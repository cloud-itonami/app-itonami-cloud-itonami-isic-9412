export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-9412" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-941-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.professionalmembershipassociation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic9412" as const;
export const ONTOLOGY_DISPLAY_NAME = "Professional Membership Organization Governance" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 9412 — activities of professional membership organizations — covering member intake, jurisdiction assessment, ethics-complaint screening, certification issuance, and disciplina" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/professional-membership-association-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MemberApplication": "entityId",
  "JurisdictionAssessment": "entityId",
  "EthicsComplaint": "entityId",
  "CertificationRecord": "entityId",
  "DisciplinaryReferral": "entityId",
  "GovernancePolicy": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-member-application": {
    "objectType": "MemberApplication",
    "primaryKey": "entityId"
  },
  "complete-jurisdiction-assessment": {
    "objectType": "JurisdictionAssessment",
    "primaryKey": "entityId"
  },
  "screen-ethics-complaint": {
    "objectType": "EthicsComplaint",
    "primaryKey": "entityId"
  },
  "issue-certification": {
    "objectType": "CertificationRecord",
    "primaryKey": "entityId"
  },
  "finalize-disciplinary-referral": {
    "objectType": "DisciplinaryReferral",
    "primaryKey": "entityId"
  },
  "activate-governance-policy": {
    "objectType": "GovernancePolicy",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
