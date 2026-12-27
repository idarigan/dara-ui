import { useState } from "react";
import {
  Button,
  Modal,
  PageLoader,
  useI18n,
  usePageLoader,
  useToast,
} from "../../index";
import { Preview, Section } from "../shared/Section";

const loaders = [
  { shape: "spinner", color: "primary" },
  { shape: "ring", color: "secondary" },
  { shape: "dots", color: "accent" },
  { shape: "pulse", color: "success" },
  { shape: "bars", color: "warning" },
] as const;

export const FeedbackSection = () => {
  const { t } = useI18n();
  const toast = useToast();
  const loader = usePageLoader();
  const [isOpen, setIsOpen] = useState(false);
  const [isLargeOpen, setIsLargeOpen] = useState(false);

  const simulateRoute = () => {
    loader.show({
      label: t("demo.feedback.pageLoader.navigating"),
      shape: "spinner",
      showBrand: true,
      minDuration: 600,
    });
    setTimeout(() => loader.hide(), 1800);
  };

  const simulateFetch = () => {
    loader.wrap(
      async () => {
        await new Promise((resolve) => setTimeout(resolve, 1600));
      },
      { label: t("demo.feedback.pageLoader.fetching"), shape: "dots" },
    );
  };

  const simulateUpload = () => {
    loader.show({
      label: t("demo.feedback.pageLoader.uploading"),
      shape: "bars",
      showProgress: true,
    });

    let progress = 0;
    const timer = window.setInterval(() => {
      progress += 5;
      loader.setProgress(progress);

      if (progress >= 100) {
        window.clearInterval(timer);
        window.setTimeout(() => loader.hide(), 300);
      }
    }, 100);
  };

  return (
    <Section
      id="feedback"
      title={t("demo.sections.feedback.title")}
      description={t("demo.sections.feedback.description")}
    >
      <Preview
        title={t("demo.feedback.toast.title")}
        code={`const toast = useToast();\ntoast.success("Mission complete!");`}
      >
        <Button
          variant="success"
          onClick={() => toast.success(t("demo.feedback.toast.successMessage"))}
        >
          {t("demo.feedback.toast.success")}
        </Button>
        <Button
          variant="danger"
          onClick={() => toast.error(t("demo.feedback.toast.errorMessage"))}
        >
          {t("demo.feedback.toast.error")}
        </Button>
        <Button
          variant="outline"
          onClick={() => toast.warning(t("demo.feedback.toast.warningMessage"))}
        >
          {t("demo.feedback.toast.warning")}
        </Button>
        <Button
          variant="glass"
          onClick={() => toast.info(t("demo.feedback.toast.infoMessage"))}
        >
          {t("demo.feedback.toast.info")}
        </Button>
      </Preview>

      <Preview title={t("demo.feedback.modal.title")}>
        <Button variant="primary" onClick={() => setIsOpen(true)}>
          {t("demo.feedback.modal.open")}
        </Button>
        <Button variant="glass" onClick={() => setIsLargeOpen(true)}>
          {t("demo.feedback.modal.openLarge")}
        </Button>
        <Modal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title={t("demo.feedback.modal.archiveAccess")}
          confirmText={t("demo.feedback.modal.accept")}
          cancelText={t("modal.decline")}
        >
          {t("demo.feedback.modal.description")}
        </Modal>
        <Modal
          isOpen={isLargeOpen}
          onClose={() => setIsLargeOpen(false)}
          title={t("demo.feedback.modal.largeTitle")}
          size="lg"
        >
          {t("demo.feedback.modal.largeDescription")}
        </Modal>
      </Preview>

      <Preview title={t("demo.feedback.pageLoader.shapes")} grid>
        {loaders.map(({ shape, color }) => (
          <PageLoader
            key={shape}
            inline
            shape={shape}
            color={color}
            label={t(`demo.feedback.pageLoader.${shape}`)}
          />
        ))}
      </Preview>

      <Preview title={t("demo.feedback.pageLoader.overlay")}>
        <Button variant="primary" onClick={simulateRoute}>
          {t("demo.feedback.pageLoader.route")}
        </Button>
        <Button variant="secondary" onClick={simulateFetch}>
          {t("demo.feedback.pageLoader.fetch")}
        </Button>
        <Button variant="accent" onClick={simulateUpload}>
          {t("demo.feedback.pageLoader.upload")}
        </Button>
      </Preview>
    </Section>
  );
};
