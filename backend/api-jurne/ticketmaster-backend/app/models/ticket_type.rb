class TicketType < ApplicationRecord
  belongs_to :event

  has_many :order_items
  has_many :tickets
end