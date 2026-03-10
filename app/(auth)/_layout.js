import { Slot } from "expo-router";
import { GuestRouter } from "../../components/GuestRouter";

export default function AuthLayout() {
  return (
    <GuestRouter>
      <Slot />
    </GuestRouter>
  );
}
