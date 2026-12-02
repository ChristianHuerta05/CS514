class AddQueueTimingToOrders < ActiveRecord::Migration[8.1]
  def change
    add_column :orders, :purchase_pass_issued_at, :datetime
    add_column :orders, :checkout_delay_ms, :integer
    add_column :orders, :velocity_flagged, :boolean, null: false, default: false
  end
end
