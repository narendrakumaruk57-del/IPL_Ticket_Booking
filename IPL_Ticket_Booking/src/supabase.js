
import { createClient } from "@supabase/supabase-js";

const supabaseUrl =
  "https://ffjxiqoytcqcrwmievra.supabase.co";

const supabaseKey = "sb_publishable_nrhsBZtg4LoANlh1Nlsrrg_dFEW8Qff";

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);
