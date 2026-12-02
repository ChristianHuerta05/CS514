# frozen_string_literal: true

class Order < ApplicationRecord
  belongs_to :user
  belongs_to :event

  has_many :order_items
  has_many :tickets
end