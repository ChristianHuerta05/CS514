class Event < ApplicationRecord
  has_many :ticket_types
  has_many :orders
end