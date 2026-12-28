// Tallyholm tracker (only present on tallyholm.app; always call with optional chaining).
interface Window {
  tallyholm?: ((cmd: 'goal' | 'identify' | 'pageview', a?: any, b?: any) => void) & {
    q?: unknown[];
    attribution?: () => { ml_visitor_id?: string; ml_session_id?: string };
  };
}
