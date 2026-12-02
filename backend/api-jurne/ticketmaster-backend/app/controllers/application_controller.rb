class ApplicationController < ActionController::API
  attr_reader :current_user

  private

  def authenticate_user!
    authorization = request.headers["Authorization"]
    scheme, token = authorization.to_s.split(" ", 2)

    unless scheme == "Bearer" && token.present?
      return render json: { error: "Unauthorized" }, status: :unauthorized
    end

    payload = JWT.decode(
      token,
      ENV.fetch("JWT_SECRET"),
      true,
      algorithm: "HS256"
    ).first

    @current_user = User.find(payload.fetch("user_id"))
  rescue JWT::DecodeError, KeyError, ActiveRecord::RecordNotFound
    render json: { error: "Unauthorized" }, status: :unauthorized
  end
end