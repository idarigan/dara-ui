import {
  Badge,
  Button,
  Card,
  Progress,
  StatsWidget,
  Table,
  useI18n,
} from "../../index";
import type { TableColumn } from "../../index";

interface ProjectRow {
  name: string;
  team: string;
  progress: number;
  status: "onTrack" | "atRisk" | "done";
}

const statusVariants = {
  onTrack: "success",
  atRisk: "warning",
  done: "primary",
} as const;

export const DashboardExample = () => {
  const { t } = useI18n();
  const text = (key: string) => t(`demo.site.content.dashboard.${key}`);

  const kpis = [
    { label: text("visitors"), value: "18.4k", trend: 12 },
    { label: text("revenue"), value: "$9,240", trend: 8 },
    { label: text("tickets"), value: "32", trend: -5 },
  ];

  const rows: ProjectRow[] = [
    {
      name: text("rowOne"),
      team: text("teamDesign"),
      progress: 82,
      status: "onTrack",
    },
    {
      name: text("rowTwo"),
      team: text("teamProduct"),
      progress: 46,
      status: "atRisk",
    },
    {
      name: text("rowThree"),
      team: text("teamSupport"),
      progress: 100,
      status: "done",
    },
    {
      name: text("rowFour"),
      team: text("teamFinance"),
      progress: 64,
      status: "onTrack",
    },
  ];

  const columns: TableColumn<ProjectRow>[] = [
    { key: "name", header: text("project"), sortable: true },
    { key: "team", header: text("team"), sortable: true },
    {
      key: "progress",
      header: text("progress"),
      sortable: true,
      width: "35%",
      render: (row) => (
        <Progress
          value={row.progress}
          size="sm"
          color="gradient"
          showLabel
          labelPosition="right"
        />
      ),
    },
    {
      key: "status",
      header: text("status"),
      render: (row) => (
        <Badge size="sm" variant={statusVariants[row.status]}>
          {text(row.status)}
        </Badge>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-heading text-2xl font-bold text-[var(--color-text-primary)]">
            {text("title")}
          </h2>
          <p className="text-sm text-[var(--color-text-secondary)]">
            {text("subtitle")}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="glass" size="sm">
            {text("export")}
          </Button>
          <Button size="sm" glow="primary">
            {text("create")}
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {kpis.map((kpi) => (
          <Card key={kpi.label} float>
            <p className="text-xs uppercase tracking-wider text-[var(--color-text-tertiary)]">
              {kpi.label}
            </p>
            <div className="mt-2 flex items-end justify-between gap-3">
              <span className="font-heading text-3xl font-bold" dir="ltr">
                {kpi.value}
              </span>
              <Badge
                size="sm"
                outline
                variant={kpi.trend > 0 ? "success" : "danger"}
              >
                {kpi.trend > 0 ? "+" : ""}
                {kpi.trend}%
              </Badge>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <Table<ProjectRow>
          caption={text("caption")}
          columns={columns}
          data={rows}
          rowKey={(row) => row.name}
          striped
        />
        <StatsWidget
          variant="bar"
          title={text("goals")}
          glow="primary"
          stats={[
            {
              label: text("goalReviews"),
              value: 14,
              max: 20,
              unit: "",
              color: "primary",
            },
            {
              label: text("goalReleases"),
              value: 3,
              max: 4,
              unit: "",
              color: "secondary",
            },
            {
              label: text("goalReplies"),
              value: 86,
              max: 120,
              unit: "",
              color: "success",
            },
          ]}
        />
      </div>
    </div>
  );
};

export default DashboardExample;
