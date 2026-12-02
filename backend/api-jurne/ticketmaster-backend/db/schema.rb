# This file is auto-generated from the current state of the database. Instead
# of editing this file, please use the migrations feature of Active Record to
# incrementally modify your database, and then regenerate this schema definition.
#
# This file is the source Rails uses to define your schema when running `bin/rails
# db:schema:load`. When creating a new database, `bin/rails db:schema:load` tends to
# be faster and is potentially less error prone than running all of your
# migrations from scratch. Old migrations may fail to apply correctly if those
# migrations use external dependencies or application code.
#
# It's strongly recommended that you check this file into your version control system.

ActiveRecord::Schema[8.1].define(version: 2026_12_02_202536) do
  # These are extensions that must be enabled in order to support this database
  enable_extension "pg_catalog.plpgsql"

  create_table "events", id: :serial, force: :cascade do |t|
    t.integer "venue_id"
    t.string "title", limit: 200
    t.datetime "starts_at", precision: nil
    t.datetime "onsale_at", precision: nil
  end

  create_table "order_items", force: :cascade do |t|
    t.bigint "order_id"
    t.bigint "ticket_type_id"
    t.integer "quantity", null: false
    t.decimal "unit_price", precision: 10, scale: 2, null: false
    t.index ["order_id"], name: "index_order_items_on_order_id"
    t.index ["ticket_type_id"], name: "index_order_items_on_ticket_type_id"
  end

  create_table "orders", id: :serial, force: :cascade do |t|
    t.integer "user_id"
    t.integer "event_id"
    t.string "status", limit: 20, default: "pending"
    t.decimal "total", precision: 10, scale: 2
    t.datetime "created_at", precision: nil, default: -> { "now()" }
    t.datetime "purchase_pass_issued_at"
    t.integer "checkout_delay_ms"
    t.boolean "velocity_flagged", default: false, null: false
  end

  create_table "queue_entries", id: :serial, force: :cascade do |t|
    t.integer "event_id"
    t.integer "user_id"
    t.string "ip_subnet", limit: 64
    t.float "sort_key"
    t.datetime "joined_at", precision: nil

    t.unique_constraint ["event_id", "user_id"], name: "queue_entries_event_id_user_id_key"
  end

  create_table "ticket_types", id: :serial, force: :cascade do |t|
    t.integer "event_id"
    t.string "name", limit: 50
    t.decimal "price", precision: 10, scale: 2
    t.integer "quantity_total"
    t.integer "quantity_sold", default: 0
  end

  create_table "tickets", id: :serial, force: :cascade do |t|
    t.integer "order_id"
    t.integer "ticket_type_id"
    t.integer "owner_id"
    t.string "status", limit: 20, default: "ready"
    t.string "qr_code", limit: 255

    t.unique_constraint ["qr_code"], name: "tickets_qr_code_key"
  end

  create_table "user_signals", id: :serial, force: :cascade do |t|
    t.integer "user_id"
    t.string "kind", limit: 20
    t.string "value", limit: 255

    t.unique_constraint ["user_id", "kind", "value"], name: "user_signals_user_id_kind_value_key"
  end

  create_table "users", id: :serial, force: :cascade do |t|
    t.string "email", limit: 255, null: false
    t.string "password_hash", limit: 255, null: false
    t.string "name", limit: 100
    t.datetime "created_at", precision: nil, default: -> { "now()" }
    t.integer "trust_level", default: 0
    t.string "phone", limit: 20

    t.unique_constraint ["email"], name: "users_email_key"
    t.unique_constraint ["phone"], name: "users_phone_key"
  end

  create_table "venues", id: :serial, force: :cascade do |t|
    t.string "name", limit: 150
    t.string "city", limit: 100
    t.integer "capacity"
  end

  add_foreign_key "events", "venues", name: "events_venue_id_fkey"
  add_foreign_key "order_items", "orders"
  add_foreign_key "order_items", "ticket_types"
  add_foreign_key "orders", "events", name: "orders_event_id_fkey"
  add_foreign_key "orders", "users", name: "orders_user_id_fkey"
  add_foreign_key "queue_entries", "events", name: "queue_entries_event_id_fkey"
  add_foreign_key "queue_entries", "users", name: "queue_entries_user_id_fkey"
  add_foreign_key "ticket_types", "events", name: "ticket_types_event_id_fkey"
  add_foreign_key "tickets", "orders", name: "tickets_order_id_fkey"
  add_foreign_key "tickets", "ticket_types", name: "tickets_ticket_type_id_fkey"
  add_foreign_key "tickets", "users", column: "owner_id", name: "tickets_owner_id_fkey"
  add_foreign_key "user_signals", "users", name: "user_signals_user_id_fkey"
end
