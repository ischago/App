import { ProtectedRouter } from "../../components/ProtectedRouter";
import { Layout, Calendar, NativeDateService } from "@ui-kitten/components";

import { i18n } from "../../utils/i18n";
import { ScreenLayout } from "../../components/ScreenLayout";

export default function Events() {
  const localizer = new NativeDateService("es", { i18n, startDayOfWeek: 1 });

  return (
    <ProtectedRouter>
      <ScreenLayout>
        <Calendar
          dateService={localizer}
          style={{ boxShadow: "1px 1px 7px #0002" }}
        />
      </ScreenLayout>
    </ProtectedRouter>
  );
}
