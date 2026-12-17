// The Pendo agent (window.pendo) is loaded by the Pendo install snippet, when present.
interface Window {
  pendo?: {
    trackAgent: (eventType: "prompt" | "agent_response" | "user_reaction", metadata: object) => void;
  };
}
