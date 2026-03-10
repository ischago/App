import LoginWith from "./(auth)/logins";

import { GuestRouter } from "../components/GuestRouter";

export default function Index() {
  return (
    <GuestRouter>
      <LoginWith />
    </GuestRouter>
  );
}
