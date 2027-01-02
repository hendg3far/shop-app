import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../store/authSlice";
import { replaceCart } from "../store/cartSlice";
import { clearAuth, getCart } from "../utils/storage";

export default function useLogout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return () => {
    clearAuth();
    dispatch(logout());
    dispatch(replaceCart(getCart()));
    navigate("/login");
  };
}
