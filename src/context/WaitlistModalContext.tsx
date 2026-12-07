import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import WaitlistModal from "../Components/WaitlistModal";
import type { WaitlistRole } from "../Lib/waitlist";

interface WaitlistModalApi {
  /** Open the waitlist modal, optionally pre-selecting the customer/rider path. */
  open: (role?: WaitlistRole) => void;
}

const WaitlistModalContext = createContext<WaitlistModalApi>({ open: () => {} });

/**
 * Gives every page a way to open the same waitlist modal the navbar uses, so
 * calls to action on /pricing or /ride-with-ridely don't have to navigate back
 * to the homepage mid-read.
 */
export function WaitlistModalProvider({ children }: { children: ReactNode }) {
  const [show, setShow] = useState(false);
  const [initialRole, setInitialRole] = useState<WaitlistRole | undefined>();

  const open = useCallback((role?: WaitlistRole) => {
    setInitialRole(role);
    setShow(true);
  }, []);

  const close = useCallback(() => setShow(false), []);

  const value = useMemo(() => ({ open }), [open]);

  return (
    <WaitlistModalContext.Provider value={value}>
      {children}
      <WaitlistModal
        show={show}
        onClose={close}
        initialRole={initialRole}
      />
    </WaitlistModalContext.Provider>
  );
}

export function useWaitlistModal() {
  return useContext(WaitlistModalContext);
}
