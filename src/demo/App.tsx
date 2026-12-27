import { useCallback, useState } from "react";
import {
  I18nProvider,
  PageLoaderProvider,
  ThemeProvider,
  ToastProvider,
} from "../index";
import { BackgroundProvider } from "./background/BackgroundProvider";
import { DEFAULT_LANGUAGE, languages } from "./i18n";
import type { Dictionaries } from "./i18n";
import { Shell } from "./layout/Shell";

// ============================================
// APP
// ============================================

function App({ initial }: { initial: Dictionaries }) {
  const [dictionaries, setDictionaries] = useState(initial);

  const addDictionary = useCallback((dictionary: Dictionaries) => {
    setDictionaries((current) => ({ ...current, ...dictionary }));
  }, []);

  return (
    <ToastProvider>
      <I18nProvider
        translations={dictionaries}
        languages={languages}
        defaultLanguage={DEFAULT_LANGUAGE}
      >
        <ThemeProvider defaultTheme="nightfall">
          <BackgroundProvider>
            <PageLoaderProvider>
              <Shell dictionaries={dictionaries} onLoad={addDictionary} />
            </PageLoaderProvider>
          </BackgroundProvider>
        </ThemeProvider>
      </I18nProvider>
    </ToastProvider>
  );
}

export default App;
