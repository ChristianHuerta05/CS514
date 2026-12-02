import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  createOrder,
  getMyOrders,
  getMyTickets,
  payOrder,
  updateMe,
} from "./api/client";
import { BLOCK_MS } from "./data/traps";

const KEY = "fairseat-counter";
const SessionContext = createContext(null);

const empty = {
  user: null,
  token: null,
  hold: null,
  orders: [],
  tickets: [],
  blockedUntil: null,
};

function stillBlocked(blockedUntil) {
  return typeof blockedUntil === "number" && blockedUntil > Date.now();
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty;
    const saved = JSON.parse(raw);
    const blockedUntil = stillBlocked(saved.blockedUntil)
      ? saved.blockedUntil
      : null;
    return {
      user: blockedUntil ? null : (saved.user ?? null),
      token: blockedUntil ? null : (saved.token ?? null),
      hold: blockedUntil ? null : (saved.hold ?? null),
      orders: Array.isArray(saved.orders) && !blockedUntil ? saved.orders : [],
      tickets:
        Array.isArray(saved.tickets) && !blockedUntil ? saved.tickets : [],
      blockedUntil,
    };
  } catch {
    return empty;
  }
}

export function SessionProvider({ children }) {
  const [state, setState] = useState(load);

  useEffect(() => {
    const toSave = stillBlocked(state.blockedUntil)
      ? state
      : { ...state, blockedUntil: null };
    localStorage.setItem(KEY, JSON.stringify(toSave));
  }, [state]);

  useEffect(() => {
    if (!stillBlocked(state.blockedUntil)) {
      if (state.blockedUntil != null) {
        setState((current) => ({ ...current, blockedUntil: null }));
      }
      return undefined;
    }
    const wait = Math.max(0, state.blockedUntil - Date.now());
    const timer = setTimeout(() => {
      setState((current) => ({ ...current, blockedUntil: null }));
    }, wait);
    return () => clearTimeout(timer);
  }, [state.blockedUntil]);

  useEffect(() => {
    const { token, user } = state;
    if (!token || user?.local) return;
    let cancel = false;
    Promise.all([getMyOrders(token), getMyTickets(token)]).then(
      ([orders, tickets]) => {
        if (!cancel) {
          setState((current) => ({
            ...current,
            orders: orders || [],
            tickets: tickets || [],
          }));
        }
      },
    );
    return () => {
      cancel = true;
    };
  }, [state.token]);

  const blocked = stillBlocked(state.blockedUntil);

  const sold = useMemo(() => {
    const map = {};
    for (const ticket of state.tickets) {
      map[ticket.ticket_type_id] = (map[ticket.ticket_type_id] || 0) + 1;
    }
    return map;
  }, [state.tickets]);

  const markBlocked = useCallback(() => {
    setState({
      user: null,
      token: null,
      hold: null,
      orders: [],
      tickets: [],
      blockedUntil: Date.now() + BLOCK_MS,
    });
  }, []);

  const api = useMemo(() => {
    return {
      user: state.user,
      token: state.token,
      hold: state.hold,
      orders: state.orders,
      tickets: state.tickets,
      blocked,
      sold,
      markBlocked,
      left(tier) {
        return Math.max(0, Number(tier.remaining || 0) - (sold[tier.id] || 0));
      },
      setHold(hold) {
        setState((current) =>
          stillBlocked(current.blockedUntil) ? current : { ...current, hold },
        );
      },
      clearHold() {
        setState((current) => ({ ...current, hold: null }));
      },
      signIn(user, token = null) {
        setState((current) =>
          stillBlocked(current.blockedUntil)
            ? current
            : { ...current, user, token },
        );
      },
      signOut() {
        setState((current) => ({
          ...current,
          user: null,
          token: null,
          orders: [],
          tickets: [],
        }));
      },
      async updateProfile(body) {
        const updated = await updateMe(state.token, body);
        setState((current) => ({
          ...current,
          user: { ...current.user, name: updated.name, email: updated.email },
        }));
        return updated;
      },
      async pay({ name, event, items, purchasePass }) {
        if (blocked) return null;

        const orderBody = {
          event_id: event.id,
          items: items.map((i) => ({
            ticket_type_id: i.ticket_type_id,
            quantity: i.quantity,
          })),
        }

        if (purchasePass) {
          orderBody.purchase_pass = purchasePass
        }

        const order = await createOrder(state.token, orderBody)
        
          const paidOrder = await payOrder(state.token, order.id);
          const [allOrders, allTickets] = await Promise.all([
            getMyOrders(state.token),
            getMyTickets(state.token),
          ]);
          const newTickets = (allTickets || []).filter(
            (t) => t.order_id === order.id,
          );
          setState((current) => ({
            ...current,
            hold: null,
            orders: allOrders || current.orders,
            tickets: allTickets || current.tickets,
          }));
          return { order: paidOrder, tickets: newTickets };
      },
    };
  }, [blocked, markBlocked, sold, state]);

  return (
    <SessionContext.Provider value={api}>{children}</SessionContext.Provider>
  );
}

export function useSession() {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error("useSession requires SessionProvider");
  return ctx;
}
