import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-9412 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMemberApplication = defineObject({
  apiName: "MemberApplication",
  displayName: "Member Application",
  pluralDisplayName: "Member Applications",
  description: "A prospective applicant seeking admission to a professional membership organization.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    applicantName: str(),
    submissionDate: ts(),
    membershipTier: str(),
    isProvisional: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionAssessment = defineObject({
  apiName: "JurisdictionAssessment",
  displayName: "Jurisdiction Assessment",
  pluralDisplayName: "Jurisdiction Assessments",
  description: "Evaluation of whether an applicant falls within the regulatory jurisdiction of the membership organization.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    assessmentDate: ts(),
    complianceScore: dbl(),
    isCompliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEthicsComplaint = defineObject({
  apiName: "EthicsComplaint",
  displayName: "Ethics Complaint",
  pluralDisplayName: "Ethics Complaints",
  description: "A formal complaint filed against a member regarding professional conduct or ethical breaches.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    complaintText: str(),
    filedDate: ts(),
    severityLevel: int(),
    isScreened: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCertificationRecord = defineObject({
  apiName: "CertificationRecord",
  displayName: "Certification Record",
  pluralDisplayName: "Certification Records",
  description: "An issued certification or credential granted to a member by the organization.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    certificationName: str(),
    issuedDate: ts(),
    expiryDate: ts(),
    isValid: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDisciplinaryReferral = defineObject({
  apiName: "DisciplinaryReferral",
  displayName: "Disciplinary Referral",
  pluralDisplayName: "Disciplinary Referrals",
  description: "A referral of a member to an external disciplinary body following internal ethics proceedings.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    referralReason: str(),
    referralDate: ts(),
    externalBodyName: str(),
    isFinalized: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernancePolicy = defineObject({
  apiName: "GovernancePolicy",
  displayName: "Governance Policy",
  pluralDisplayName: "Governance Policys",
  description: "A policy document governing the operations of the membership organization, including admission criteria, ethics standards, and disciplinary procedures.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyTitle: str(),
    effectiveDate: ts(),
    revisionCount: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMemberApplicationAssessment = defineLink({
  apiName: "memberApplicationAssessment",
  one: {
    object: objMemberApplication,
    metadata: {
      apiName: "jurisdictionAssessments",
      displayName: "jurisdictionAssessments",
      pluralDisplayName: "jurisdictionAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJurisdictionAssessment,
    metadata: {
      apiName: "memberApplications",
      displayName: "memberApplications",
      pluralDisplayName: "memberApplications",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEthicsComplaintReferral = defineLink({
  apiName: "ethicsComplaintReferral",
  one: {
    object: objEthicsComplaint,
    metadata: {
      apiName: "disciplinaryReferrals",
      displayName: "disciplinaryReferrals",
      pluralDisplayName: "disciplinaryReferrals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDisciplinaryReferral,
    metadata: {
      apiName: "ethicsComplaints",
      displayName: "ethicsComplaints",
      pluralDisplayName: "ethicsComplaints",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMemberCertification = defineLink({
  apiName: "memberCertification",
  one: {
    object: objMemberApplication,
    metadata: {
      apiName: "certificationRecords",
      displayName: "certificationRecords",
      pluralDisplayName: "certificationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCertificationRecord,
    metadata: {
      apiName: "memberApplications",
      displayName: "memberApplications",
      pluralDisplayName: "memberApplications",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPolicyGovernsComplaint = defineLink({
  apiName: "policyGovernsComplaint",
  one: {
    object: objGovernancePolicy,
    metadata: {
      apiName: "governedComplaints",
      displayName: "governedComplaints",
      pluralDisplayName: "governedComplaints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEthicsComplaint,
    metadata: {
      apiName: "governingPolicies",
      displayName: "governingPolicies",
      pluralDisplayName: "governingPolicies",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPolicyGovernsReferral = defineLink({
  apiName: "policyGovernsReferral",
  one: {
    object: objGovernancePolicy,
    metadata: {
      apiName: "governedReferrals",
      displayName: "governedReferrals",
      pluralDisplayName: "governedReferrals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDisciplinaryReferral,
    metadata: {
      apiName: "governingPolicies",
      displayName: "governingPolicies",
      pluralDisplayName: "governingPolicies",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitMemberApplication = defineCreateObjectAction({
  objectType: objMemberApplication,
  apiName: "submit-member-application",
  displayName: "Submit Member Application",
  description: "Creates a new member application record and sets isProvisional to true pending jurisdiction assessment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    applicantName: reqStr(),
    submissionDate: reqTs(),
    membershipTier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteJurisdictionAssessment = defineCreateObjectAction({
  objectType: objJurisdictionAssessment,
  apiName: "complete-jurisdiction-assessment",
  displayName: "Complete Jurisdiction Assessment",
  description: "Records the outcome of a jurisdiction assessment including compliance score and compliance determination.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    assessmentDate: reqTs(),
    complianceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScreenEthicsComplaint = defineCreateObjectAction({
  objectType: objEthicsComplaint,
  apiName: "screen-ethics-complaint",
  displayName: "Screen Ethics Complaint",
  description: "Performs initial screening of an ethics complaint and updates the isScreened flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    complaintText: reqStr(),
    filedDate: reqTs(),
    severityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueCertification = defineCreateObjectAction({
  objectType: objCertificationRecord,
  apiName: "issue-certification",
  displayName: "Issue Certification",
  description: "Issues a new certification to a member, setting the issued date and validity status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    certificationName: reqStr(),
    issuedDate: reqTs(),
    expiryDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeDisciplinaryReferral = defineCreateObjectAction({
  objectType: objDisciplinaryReferral,
  apiName: "finalize-disciplinary-referral",
  displayName: "Finalize Disciplinary Referral",
  description: "Marks a disciplinary referral as finalized after external body review is complete.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    referralReason: reqStr(),
    referralDate: reqTs(),
    externalBodyName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateGovernancePolicy = defineCreateObjectAction({
  objectType: objGovernancePolicy,
  apiName: "activate-governance-policy",
  displayName: "Activate Governance Policy",
  description: "Sets a governance policy to active status and increments the revision count.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyTitle: reqStr(),
    effectiveDate: reqTs(),
    revisionCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
