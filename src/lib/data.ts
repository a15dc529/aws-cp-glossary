export type Category = {
  id: number;
  slug: string;
  title: string;
};

export type GlossaryTerm = {
  term: string;
  en?: string;
  desc: string;
};

export const categories: Category[] = [
  {
    id: 1,
    slug: "basics",
    title: "クラウドの基本概念",
  },
  {
    id: 2,
    slug: "architecture-availability",
    title: "アーキテクチャ設計・可用性",
  },
  {
    id: 3,
    slug: "network",
    title: "ネットワーク",
  },
  {
    id: 4,
    slug: "global-infra",
    title: "グローバルインフラ",
  },
  {
    id: 5,
    slug: "security-compliance",
    title: "セキュリティ・コンプライアンス",
  },
  {
    id: 6,
    slug: "operations-monitoring",
    title: "運用管理・監視",
  },
  {
    id: 7,
    slug: "storage-data",
    title: "ストレージ・データ管理",
  },
  {
    id: 8,
    slug: "migration-optimization",
    title: "移行・最適化",
  },
  {
    id: 9,
    slug: "business-cost",
    title: "ビジネス・コスト管理",
  },
  {
    id: 10,
    slug: "emerging-tech",
    title: "先端技術",
  },
];

export const termsBySlug: Record<string, GlossaryTerm[]> = {
  basics: [
    {
      term: "クラウドコンピューティング",
      en: "Cloud Computing",
      desc: "インターネット経由でオンデマンドに IT リソース（サーバー、ストレージ、データベース等）を利用できるモデル。自社でハードウェアを所有せず、必要に応じてスケールや課金が可能。",
    },
    {
      term: "オンプレミス",
      en: "On-Premises",
      desc: "自社内（自前のデータセンターやサーバールーム）にITインフラを構築、運用する形態。クラウドと対比で語られ、初期投資や管理負荷が大きくなることが多い。",
    },
    {
      term: "ハイブリッドクラウド",
      en: "Hybrid Cloud",
      desc: "オンプレミス環境とクラウド環境を組み合わせた利用形態。機密データはオンプレミスに保持つつ、必要に応じてクラウドを活用することで柔軟な運用を可能にする。",
    },
    {
      term: "パブリッククラウド",
      en: "Public Cloud",
      desc: "一般公開され、誰でもアカウントを作成して利用できるクラウド。物理リソースは他ユーザーと共有しつつ論理的に分離されてる。",
    },
    {
      term: "プライベートクラウド",
      en: "Private Cloud",
      desc: "特定組織専用にクラウド技術を使って構築されたシステム。セキュリティやカスタマイズ性を重視する場合に用いられる、オンプレミスや専用ホスティングなどの形をとる",
    },
    {
      term: "オンデマンド",
      en: "On-Demand",
      desc: "必要なときに必要な分だけリソースを利用し、その分だけ費用を支払う方式。クラウドの柔軟な利用モデルを表すキーワード。",
    },
    {
      term: "従量課金",
      en: "PayーAsーYou-Go",
      desc: "実際に消費したリソース量、時間に応じて料金が発生する課金形態。初期費用を抑えられ、スモールスタートがしやすい。",
    },
    {
      term: "予約課金",
      en: "Reserved Instance Pricing",
      desc: "一定期間のリソース利用を予約することで割引を得られる課金形態。長期利用が確定している場合のコスト最適化に有効。",
    },
    {
      term: "スポット",
      en: "Spot Instance",
      desc: "市場原理（需要と供給）で変動する安価なリソース枠。需要が高まるとインスタンスが回収されるリスクがあるため、バッチ処理など中断耐性が高い用途に向けている。",
    },
    {
      term: "IaaS",
      en: "Infrastructure as a Service",
      desc: "ーバーやネットワークのインフラをサービスとして提供する形態。OSやミドルウエアの管理はユーザー側が行うが、物理ハードウエアの保守はクラウドプロバイダが担当。サ",
    },
    {
      term: "PaaS",
      en: "Platform as a Service",
      desc: "アプリケーション実行基盤（OS,ミドルウェアなど）を提供する形態。開発者はアプリの開発に専念でき、OSパッチ適用などの運用はプロバイダが行う。",
    },
    {
      term: "SaaS",
      en: "Software as a Service",
      desc: "ソフトウエアそのものをインターネット越しに提供する形態。ユーザーはブラウザなどで利用するだけで、インフラやアプリの管理はベンダーが担当。",
    },
    {
      term: "サーバーレス",
      en: "Serverless",
      desc: "アプリケーションの実行中だけリソースを消費するモデル。インフラ管理を意識せず、稼働していない間はほぼコストがかからない",
    },
    {
      term: "クラウドネイティブ",
      en: "Cloud Native",
      desc: "クラウド環境でのスケーラビリティ、弾力性、コンテナやマイクロサービスといった要素を最大限に活用する設計手法。短いリリースサイクルや自動スケールが行いやすい。",
    },
    {
      term: "マネージドサービス",
      en: "Managed Service",
      desc: "インフラの運用管理をクラウドプロバイダに任せ、利用者はアプリやデータに集中できる形態。",
    },
    {
      term: "共有責任モデル",
      en: "Shared Responsibility Model",
      desc: "クラウドセキュリティに関して、プロバイダと利用者が責任範囲を分担する考え方。インフラのセキュリティはプロバイダ、アプリやデータのセキュリティは利用者が担う。",
    },
  ],
  "architecture-availability": [
    {
      term: "スケーラビリティ",
      en: "Scalability",
      desc: "システムが利用負荷に応じてリソースを拡張、縮小できる能力。",
    },
    {
      term: "弾力性",
      en: "Elasticity",
      desc: "システム負荷に応じてリソースを自動的に増減させ、性能とコストを最適化する考え方。",
    },
    {
      term: "垂直スケーリング",
      en: "Vertical Scaling",
      desc: "サーバーのCPUやメモリを拡張することで性能を向上させる方法。大きいマシンに乗り換えるイメージ。",
    },
    {
      term: "水平スケーリング",
      en: "Horizontal Scaling",
      desc: "サーバー台数を増やして処理を分散し、システム性能を向上させる方法。クラウドの自動スケール機能と相性が良い。",
    },
    {
      term: "高可用性",
      en: "HA:High Availability",
      desc: "システムを長時間止めずに提供し続ける設計、運営手法。複数拠点やAZの分散で耐障害性を高める。",
    },
    {
      term: "冗長化",
      en: "Redundancy",
      desc: "主要コンポーネントを多重化し、一部が故障してもシステム全体が止まらないようにすること。",
    },
    {
      term: "耐障害性",
      en: "Fault Tolerance",
      desc: "故障発生時でもサービスを継続できる仕組みや設計。冗長化や自動フェイルオーバーで実現する。",
    },
    {
      term: "災害復旧",
      en: "DR：Disaster Recovery",
      desc: "大規模障害や災害時の復旧計画及び手順。データのバックアップや別拠点への複製を含む。",
    },
    {
      term: "目標復旧時点",
      en: "RPO：Recovery Point Objective",
      desc: "障害時にどの時点までのデータを復元するかの目標。",
    },
    {
      term: "目標復旧時間",
      en: "RTO：Recovery Time Objective",
      desc: "障害発生から復旧までに許容られる時間の目標。",
    },
    {
      term: "フェイルオーバー",
      en: "Failover",
      desc: "稼働率が障害を起こした際に、自動または手動で待機系へ切り替える仕組み。",
    },
    {
      term: "フェイルバック",
      en: "Failback",
      desc: "フェイルオーバー先から、元の本番環境に戻す仕組み。障害が復旧した後に行う。",
    },
    {
      term: "単一障害点",
      en: "SPOF：Single Point Of Failure",
      desc: "システム全体を止めてしまうリスクを持つ１つのコンポーネント。冗長化で回避する。",
    },
    {
      term: "スケーリングポリシー",
      en: "Scaling Policy",
      desc: "CPU使用率などのメトリクスに応じて、自動的にインスタンス数を増減させるのルール。",
    },
    {
      term: "SLA（サービス水準同意）",
      en: "",
      desc: "",
    },
    {
      term: "SLO（サービス水準目標）",
      en: "",
      desc: "",
    },
    {
      term: "BCP（事業継続計画）",
      en: "",
      desc: "",
    },
    {
      term: "インスタンス",
      en: "",
      desc: "",
    },
    {
      term: "マイクロサービス",
      en: "",
      desc: "",
    },
    {
      term: "コンテナ",
      en: "",
      desc: "",
    },
  ],
  network: [
    {
      term: "VPC",
      en: "",
      desc: "",
    },
    {
      term: "ルートテーブル",
      en: "",
      desc: "",
    },
    {
      term: "ネットワークACL",
      en: "",
      desc: "",
    },
    {
      term: "セキュリティグループ",
      en: "",
      desc: "",
    },
    {
      term: "VPN",
      en: "",
      desc: "",
    },
    {
      term: "DNS",
      en: "",
      desc: "",
    },
    {
      term: "サービスクォータ",
      en: "",
      desc: "",
    },
  ],
  "global-infra": [
    {
      term: "リージョン",
      en: "Region",
      desc: "",
    },
    {
      term: "AZ（アベイラビリティゾーン",
      en: "",
      desc: "",
    },
    {
      term: "エッジロケーション",
      en: "",
      desc: "",
    },
    {
      term: "ローカルリージョン/ローカルゾーン",
      en: "",
      desc: "",
    },
    {
      term: " グローバルインフラストラクチャ",
      en: "",
      desc: "",
    },
  ],
  "security-compliance": [
    {
      term: "セキュリティのベストプラクティス",
      en: "",
      desc: "",
    },
    {
      term: "MFA（多要素認証）",
      en: "",
      desc: "",
    },
    {
      term: "暗号化",
      en: "",
      desc: "",
    },
    {
      term: "鍵管理",
      en: "",
      desc: "",
    },
    {
      term: "DDoS攻撃",
      en: "",
      desc: "",
    },
    {
      term: "監査ログ",
      en: "",
      desc: "",
    },
    {
      term: "ロール",
      en: "",
      desc: "",
    },
    {
      term: "IAM",
      en: "",
      desc: "",
    },
    {
      term: "RBAC",
      en: "",
      desc: "",
    },
    {
      term: "最小権限の原則",
      en: "",
      desc: "",
    },
    {
      term: "ガバナンス",
      en: "",
      desc: "",
    },
    {
      term: "コンプライアンス",
      en: "",
      desc: "",
    },
    {
      term: "継続的コンプライアンス",
      en: "",
      desc: "",
    },
    {
      term: "監査証跡",
      en: "",
      desc: "",
    },
    {
      term: "IDS/IPS",
      en: "",
      desc: "",
    },
    {
      term: "ペネトレーションテスト",
      en: "",
      desc: "",
    },
    {
      term: "キーペア",
      en: "",
      desc: "",
    },
  ],
  "operations-monitoring": [
    {
      term: "可観測性",
      en: "",
      desc: "",
    },
    {
      term: "メトリクス",
      en: "",
      desc: "",
    },
    {
      term: "トレース",
      en: "",
      desc: "",
    },
    {
      term: "DevOps",
      en: "",
      desc: "",
    },
    {
      term: "CI/CD",
      en: "",
      desc: "",
    },
    {
      term: "アジャイル開発",
      en: "",
      desc: "",
    },
    {
      term: "可用性モニタリング",
      en: "",
      desc: "",
    },
    {
      term: "サーバーメンテナンスウィンドウ",
      en: "",
      desc: "",
    },
    {
      term: "クラウド監査",
      en: "",
      desc: "",
    },
    {
      term: "API",
      en: "",
      desc: "",
    },
    {
      term: "SDK",
      en: "",
      desc: "",
    },
  ],
  "storage-data": [
    {
      term: "オブジェクトストレージ",
      en: "",
      desc: "",
    },
    {
      term: "ブロックストレージ",
      en: "",
      desc: "",
    },
    {
      term: "ファイルストレージ",
      en: "",
      desc: "",
    },
    {
      term: "バックアップ",
      en: "",
      desc: "",
    },
    {
      term: "アーカイブ",
      en: "",
      desc: "",
    },
    {
      term: "ライフサイクル管理",
      en: "",
      desc: "",
    },
    {
      term: "データ分析基盤",
      en: "",
      desc: "",
    },
    {
      term: "シャーディング",
      en: "",
      desc: "",
    },
    {
      term: "レプリケーション",
      en: "",
      desc: "",
    },
  ],
  "migration-optimization": [
    {
      term: "リフト＆シフト",
      en: "",
      desc: "",
    },
    {
      term: "リファクタリング",
      en: "",
      desc: "",
    },
    {
      term: "レガシーアプリケーション",
      en: "",
      desc: "",
    },
    {
      term: "クラウドジャーニー",
      en: "",
      desc: "",
    },
    {
      term: "タグ付け",
      en: "",
      desc: "",
    },
    {
      term: "サイジング",
      en: "",
      desc: "",
    },
    {
      term: "キャパシティプランニング",
      en: "",
      desc: "",
    },
    {
      term: "負荷試験",
      en: "",
      desc: "",
    },
  ],
  "business-cost": [
    {
      term: "CAPEX",
      en: "",
      desc: "",
    },
    {
      term: "OPEX",
      en: "",
      desc: "",
    },
    {
      term: "TCO",
      en: "",
      desc: "",
    },
  ],
  "emerging-tech": [
    {
      term: "マルチクラウド",
      en: "",
      desc: "",
    },
    {
      term: "ベンダーロックイン",
      en: "",
      desc: "",
    },
    {
      term: "データ主権",
      en: "",
      desc: "",
    },
    {
      term: "エッジコンピューティング",
      en: "",
      desc: "",
    },
  ],
};

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}
export function getTerms(slug: string) {
  return termsBySlug[slug] ?? [];
}
