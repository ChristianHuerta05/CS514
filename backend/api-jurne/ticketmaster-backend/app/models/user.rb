# frozen_string_literal: true

class User < ApplicationRecord
  has_many :orders
  has_many :owned_tickets, class_name: "Ticket", foreign_key: :owner_id
end