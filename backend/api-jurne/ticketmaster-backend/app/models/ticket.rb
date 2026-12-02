class Ticket < ApplicationRecord
  belongs_to :order
  belongs_to :ticket_type
  belongs_to :owner, class_name: "User", foreign_key: :owner_id
end