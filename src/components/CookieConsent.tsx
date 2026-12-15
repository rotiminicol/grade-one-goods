import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import gogLogo from "@/assets/grade-one-goods-logo-black.png";
import gogLogoMark from "@/assets/grade-one-goods-mark-black.png";

const CONSENT_KEY = "grade-one-goods-cookie-consent-v1";
const OPEN_SETTINGS_EVENT = "grade-one-goods:open-cookie-settings";

type OptionalChoices = {
  preferences: boolean;
  statistics: boolean;
  marketing: boolean;
};

type SavedConsent = OptionalChoices & {
  necessary: true;
  updatedAt: string;
};

const defaultChoices: OptionalChoices = {
  preferences: false,
  statistics: false,
  marketing: false,
};

const readSavedConsent = (): SavedConsent | null => {
  try {
    const stored = window.localStorage.getItem(CONSENT_KEY);
    if (!stored) return null;
    const parsed = JSON.parse(stored) as Partial<SavedConsent>;
    if (parsed.necessary !== true || typeof parsed.updatedAt !== "string") return null;
    if ([parsed.preferences, parsed.statistics, parsed.marketing].some((value) => typeof value !== "boolean")) return null;
    return parsed as SavedConsent;
  } catch {
    return null;
  }
};

const CookieSwitch = ({
  label,
  checked,
  disabled = false,
  onChange,
}: {
  label: string;
  checked: boolean;
  disabled?: boolean;
  onChange?: () => void;
}) => (
  <div className="flex items-center gap-3">
    <span className="whitespace-nowrap text-sm font-semibold text-foreground">{label}</span>
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={`${label} cookies`}
      disabled={disabled}
      onClick={onChange}
      className={`relative inline-flex h-8 w-[58px] shrink-0 items-center rounded-full border border-foreground/10 p-[3px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 ${checked ? "bg-foreground" : "bg-[#d8d6d1]"} ${disabled ? "cursor-not-allowed opacity-80" : "cursor-pointer"}`}
    >
      <span className={`h-6 w-6 rounded-full bg-white shadow-sm transition-transform ${checked ? "translate-x-[26px]" : "translate-x-0"}`} />
    </button>
  </div>
);

const CookieConsent = () => {
  const savedOnLoad = readSavedConsent();
  const [choices, setChoices] = useState<OptionalChoices>(savedOnLoad ?? defaultChoices);
  const [isOpen, setIsOpen] = useState(savedOnLoad === null);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    const openSettings = () => {
      const saved = readSavedConsent();
      setChoices(saved ?? defaultChoices);
      setShowDetails(false);
      setIsOpen(true);
    };
    window.addEventListener(OPEN_SETTINGS_EVENT, openSettings);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, openSettings);
  }, []);

  const saveChoices = (nextChoices: OptionalChoices) => {
    const consent: SavedConsent = {
      necessary: true,
      ...nextChoices,
      updatedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(CONSENT_KEY, JSON.stringify(consent));
    } catch {
      // Keep the UI usable if browser storage is unavailable.
    }
    setChoices(nextChoices);
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/35 sm:items-end sm:px-4 sm:pb-4">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="cookie-consent-title"
        aria-describedby="cookie-consent-description"
        className="max-h-[92vh] w-full overflow-y-auto rounded-t-lg border border-border bg-background text-foreground shadow-2xl sm:max-w-[2200px] sm:rounded-lg"
      >
        <div className="mx-auto max-w-[1900px] px-5 sm:px-8 lg:px-10">
          <div className="grid gap-5 py-6 md:grid-cols-[135px_minmax(0,1fr)_250px] md:items-center md:gap-7 lg:gap-10 lg:py-7">
            <div className="hidden items-center justify-center md:flex">
              <img src={gogLogo} alt="Grade One Goods" className="h-auto w-24" />
            </div>

            <div>
              <div className="mb-2 flex items-center gap-2 md:hidden">
                <img src={gogLogoMark} alt="" className="h-7 w-7 object-contain" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em]">Grade One Goods</span>
              </div>
              <h2 id="cookie-consent-title" className="text-base font-semibold sm:text-lg">Cookies on our site</h2>
              <p id="cookie-consent-description" className="mt-2 text-sm leading-6 text-foreground/85 sm:text-[15px]">
                Essential storage remembers your privacy choice and supports core site functions. Optional preference, statistics and marketing cookies are off by default in this preview. We do not load optional analytics or advertising trackers here. Choose whether to allow optional categories below.
              </p>
              <a href="/privacy-policy" target="_blank" rel="noreferrer" className="mt-2 inline-block text-xs font-medium text-foreground underline underline-offset-4 hover:text-foreground/70">Read our privacy policy</a>
            </div>

            <div className="flex flex-col gap-2">
              <button type="button" onClick={() => saveChoices({ preferences: true, statistics: true, marketing: true })} className="min-h-11 w-full border border-foreground bg-foreground px-4 py-2 text-sm font-semibold text-background transition hover:bg-foreground/90">Allow all cookies</button>
              <button type="button" onClick={() => saveChoices(choices)} className="min-h-11 w-full border border-foreground bg-background px-4 py-2 text-sm font-semibold text-foreground transition hover:bg-muted">Allow selection</button>
              <button type="button" onClick={() => saveChoices(defaultChoices)} className="min-h-11 w-full border border-foreground/60 bg-background px-4 py-2 text-sm font-semibold text-foreground transition hover:bg-muted">Reject all</button>
            </div>
          </div>

          <div className="border-t border-border" />

          <div className="flex flex-col gap-5 py-5 lg:flex-row lg:items-center lg:justify-between lg:py-6">
            <div className="grid grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-4 sm:gap-x-8 lg:flex lg:flex-wrap lg:items-center lg:gap-x-8 xl:gap-x-10">
              <CookieSwitch label="Necessary" checked disabled />
              <CookieSwitch label="Preferences" checked={choices.preferences} onChange={() => setChoices((current) => ({ ...current, preferences: !current.preferences }))} />
              <CookieSwitch label="Statistics" checked={choices.statistics} onChange={() => setChoices((current) => ({ ...current, statistics: !current.statistics }))} />
              <CookieSwitch label="Marketing" checked={choices.marketing} onChange={() => setChoices((current) => ({ ...current, marketing: !current.marketing }))} />
            </div>
            <button type="button" onClick={() => setShowDetails((current) => !current)} aria-expanded={showDetails} className="inline-flex items-center gap-2 self-start whitespace-nowrap text-sm font-semibold text-foreground underline-offset-4 hover:underline lg:self-auto">
              {showDetails ? "Hide details" : "Show details"}
              <ChevronDown size={17} className={`transition-transform ${showDetails ? "rotate-180" : ""}`} />
            </button>
          </div>

          {showDetails && (
            <div className="grid gap-4 border-t border-border pb-6 pt-5 sm:grid-cols-2 lg:grid-cols-4">
              <div><h3 className="text-sm font-semibold">Necessary</h3><p className="mt-1 text-xs leading-5 text-muted-foreground">Required to remember your consent and support essential site functions. These cannot be switched off.</p></div>
              <div><h3 className="text-sm font-semibold">Preferences</h3><p className="mt-1 text-xs leading-5 text-muted-foreground">Would remember choices such as language or market preferences if those features are enabled.</p></div>
              <div><h3 className="text-sm font-semibold">Statistics</h3><p className="mt-1 text-xs leading-5 text-muted-foreground">Would help measure site use and improve the shopping experience. Analytics are not active in this preview.</p></div>
              <div><h3 className="text-sm font-semibold">Marketing</h3><p className="mt-1 text-xs leading-5 text-muted-foreground">Would support relevant promotions if advertising tools are configured. Marketing trackers are not active in this preview.</p></div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default CookieConsent;
