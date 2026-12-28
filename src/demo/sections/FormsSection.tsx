import { useState } from "react";
import {
  Checkbox,
  Dropdown,
  Input,
  LockIcon,
  PauseIcon,
  PlayIcon,
  Radio,
  Range,
  SearchIcon,
  SettingsIcon,
  StarIcon,
  Switch,
  UserIcon,
  useI18n,
} from "../../index";
import { Preview, Section } from "../shared/Section";
import { useDemoPrice } from "../shared/useDemoPrice";

const frameworks = [
  { value: "react", label: "React" },
  { value: "vue", label: "Vue.js" },
  { value: "svelte", label: "Svelte" },
  { value: "solid", label: "Solid.js" },
];

const plans = ["free", "pro", "enterprise"] as const;

const sizes = ["sm", "md", "lg"] as const;

const sizeLabels = { sm: "small", md: "medium", lg: "large" } as const;

export const FormsSection = () => {
  const { t } = useI18n();
  const { currency, amount } = useDemoPrice();
  const [framework, setFramework] = useState("react");
  const [plan, setPlan] = useState<(typeof plans)[number]>("pro");

  const iconOptions = [
    {
      value: "profile",
      label: t("demo.forms.dropdown.profile"),
      icon: <UserIcon />,
    },
    {
      value: "settings",
      label: t("demo.forms.dropdown.settings"),
      icon: <SettingsIcon />,
    },
    {
      value: "favorites",
      label: t("demo.forms.dropdown.favorites"),
      icon: <StarIcon />,
    },
  ];

  return (
    <Section
      id="forms"
      title={t("demo.sections.forms.title")}
      description={t("demo.sections.forms.description")}
    >
      <Preview
        title={t("demo.forms.inputs.title")}
        grid
        code={`<Input label="Email" type="email" helperText="We never share it." />`}
      >
        <Input
          label={t("demo.forms.inputs.username")}
          placeholder={t("demo.forms.inputs.usernamePlaceholder")}
          leftIcon={<UserIcon />}
        />
        <Input
          label={t("demo.forms.inputs.email")}
          type="email"
          placeholder={t("demo.forms.inputs.emailPlaceholder")}
          helperText={t("demo.forms.inputs.emailHelper")}
        />
        <Input
          label={t("demo.forms.inputs.password")}
          type="password"
          placeholder={t("demo.forms.inputs.passwordPlaceholder")}
          leftIcon={<LockIcon />}
        />
        <Input
          type="search"
          placeholder={t("demo.forms.inputs.search")}
          leftIcon={<SearchIcon />}
        />
        <Input
          placeholder={t("demo.labels.success")}
          validation="success"
          successMessage={t("demo.forms.inputs.successMessage")}
        />
        <Input
          placeholder={t("demo.labels.error")}
          validation="error"
          errorMessage={t("demo.forms.inputs.errorMessage")}
        />
        <Input placeholder={t("demo.labels.warning")} validation="warning" />
        <Input placeholder={t("demo.labels.disabled")} disabled />
      </Preview>

      <Preview title={t("demo.forms.inputs.sizes")} grid>
        {sizes.map((size) => (
          <Input
            key={size}
            size={size}
            placeholder={t(`demo.labels.${sizeLabels[size]}`)}
          />
        ))}
      </Preview>

      <Preview title={t("demo.forms.dropdown.title")}>
        <Dropdown
          options={frameworks}
          value={framework}
          onChange={setFramework}
          label={t("demo.forms.dropdown.framework")}
          placeholder={t("demo.forms.dropdown.selectFramework")}
          searchPlaceholder={t("demo.forms.dropdown.searchPlaceholder")}
          searchable
        />
        <Dropdown
          options={iconOptions}
          defaultValue="profile"
          label={t("demo.forms.dropdown.icons")}
          placeholder={t("demo.forms.dropdown.selectOption")}
        />
        <Dropdown
          options={frameworks}
          label={t("demo.labels.error")}
          placeholder={t("demo.forms.dropdown.selectOption")}
          error
          errorMessage={t("demo.forms.dropdown.errorMessage")}
        />
        <Dropdown
          options={frameworks}
          defaultValue="react"
          label={t("demo.labels.disabled")}
          disabled
        />
      </Preview>

      <Preview title={t("demo.forms.checkbox.title")}>
        <div className="flex w-full flex-wrap items-center gap-6">
          <Checkbox label={t("demo.forms.checkbox.unchecked")} />
          <Checkbox
            label={t("demo.forms.checkbox.checked")}
            defaultChecked
            glow
          />
          <Checkbox label={t("demo.labels.error")} error />
          <Checkbox label={t("demo.labels.disabled")} disabled />
        </div>
        <div className="flex w-full flex-wrap items-center gap-6">
          {sizes.map((size) => (
            <Checkbox
              key={size}
              size={size}
              label={t(`demo.labels.${sizeLabels[size]}`)}
              defaultChecked
            />
          ))}
        </div>
      </Preview>

      <Preview title={t("demo.forms.switch.title")}>
        <div className="flex w-full flex-wrap items-start gap-8">
          <Switch label={t("demo.forms.switch.off")} />
          <Switch label={t("demo.forms.switch.glowOn")} defaultChecked glow />
          <Switch
            label={t("demo.forms.switch.icons")}
            onIcon={<PlayIcon />}
            offIcon={<PauseIcon />}
            defaultChecked
          />
          <Switch label={t("demo.labels.disabled")} defaultChecked disabled />
        </div>
        <div className="flex w-full flex-wrap items-start gap-8">
          {sizes.map((size) => (
            <Switch
              key={size}
              size={size}
              label={t(`demo.labels.${sizeLabels[size]}`)}
              defaultChecked
            />
          ))}
        </div>
      </Preview>

      <Preview title={t("demo.forms.radio.title")}>
        {plans.map((value) => (
          <Radio
            key={value}
            name="demo-plan"
            value={value}
            label={t(`demo.forms.radio.${value}`)}
            checked={plan === value}
            onChange={() => setPlan(value)}
            glow={plan === value}
          />
        ))}
        <Radio label={t("demo.labels.error")} error />
        <Radio label={t("demo.labels.disabled")} disabled />
      </Preview>

      <Preview title={t("demo.forms.range.title")} grid>
        <Range defaultValue={65} label={t("demo.forms.range.volume")} />
        <Range
          defaultValue={42}
          label={t("demo.forms.range.brightness")}
          color="secondary"
        />
        <Range
          defaultValue={80}
          label={t("demo.forms.range.contrast")}
          color="accent"
        />
        <Range
          key={currency}
          defaultValue={amount(99)}
          max={amount(200)}
          step={amount(1)}
          currency={currency}
          label={t("demo.forms.range.price")}
          color="warning"
        />
      </Preview>
    </Section>
  );
};
