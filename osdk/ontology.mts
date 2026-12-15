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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-8129 under ADR-2608130100 and ADR-0093.",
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

export const objCleaningJob = defineObject({
  apiName: "CleaningJob",
  displayName: "Cleaning Job",
  pluralDisplayName: "Cleaning Jobs",
  description: "A scheduled or completed industrial cleaning job at a specific site, tracking scope, status, and completion metrics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jobCode: str(),
    siteName: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    status: str(),
    completionPercent: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCleaningCrew = defineObject({
  apiName: "CleaningCrew",
  displayName: "Cleaning Crew",
  pluralDisplayName: "Cleaning Crews",
  description: "A registered crew of industrial cleaning workers with assigned certifications, equipment, and availability windows.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crewName: str(),
    crewSize: int(),
    certifications: str(),
    availabilityStart: ts(),
    availabilityEnd: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChemicalSupplyOrder = defineObject({
  apiName: "ChemicalSupplyOrder",
  displayName: "Chemical Supply Order",
  pluralDisplayName: "Chemical Supply Orders",
  description: "An order for cleaning chemicals or specialized equipment placed with a registered vendor for a specific job or crew.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderCode: str(),
    vendorName: str(),
    orderDate: ts(),
    expectedDelivery: ts(),
    totalCost: dbl(),
    isHazmatCertified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcern = defineObject({
  apiName: "SafetyConcern",
  displayName: "Safety Concern",
  pluralDisplayName: "Safety Concerns",
  description: "A flagged safety issue such as chemical exposure, confined-space hazard, or equipment malfunction detected during or after a cleaning operation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernType: str(),
    severity: str(),
    reportedAt: ts(),
    resolvedAt: ts(),
    isResolved: bool(),
    notes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCleaningEquipment = defineObject({
  apiName: "CleaningEquipment",
  displayName: "Cleaning Equipment",
  pluralDisplayName: "Cleaning Equipments",
  description: "Specialized industrial cleaning equipment such as pressure washers, chemical degreasers, or confined-space ventilation units assigned to crews or jobs.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    equipmentTag: str(),
    equipmentType: str(),
    lastInspection: ts(),
    nextInspectionDue: ts(),
    operationalHours: dbl(),
    isOperational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCleaningSite = defineObject({
  apiName: "CleaningSite",
  displayName: "Cleaning Site",
  pluralDisplayName: "Cleaning Sites",
  description: "A physical facility or location where industrial cleaning activities are performed, with site-specific hazard profiles and access constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    siteCode: str(),
    siteAddress: str(),
    siteType: str(),
    hazardLevel: str(),
    requiresConfinedSpacePermit: bool(),
    lastAccessAudit: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAssignedCrew = defineLink({
  apiName: "assignedCrew",
  one: {
    object: objCleaningJob,
    metadata: {
      apiName: "assignedJobs",
      displayName: "assignedJobs",
      pluralDisplayName: "assignedJobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCleaningCrew,
    metadata: {
      apiName: "crewAssignments",
      displayName: "crewAssignments",
      pluralDisplayName: "crewAssignments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSiteLocation = defineLink({
  apiName: "siteLocation",
  one: {
    object: objCleaningJob,
    metadata: {
      apiName: "siteJobs",
      displayName: "siteJobs",
      pluralDisplayName: "siteJobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCleaningSite,
    metadata: {
      apiName: "jobSites",
      displayName: "jobSites",
      pluralDisplayName: "jobSites",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSupplyOrder = defineLink({
  apiName: "supplyOrder",
  one: {
    object: objCleaningJob,
    metadata: {
      apiName: "jobSupplyOrders",
      displayName: "jobSupplyOrders",
      pluralDisplayName: "jobSupplyOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChemicalSupplyOrder,
    metadata: {
      apiName: "orderJobs",
      displayName: "orderJobs",
      pluralDisplayName: "orderJobs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSafetyFlag = defineLink({
  apiName: "safetyFlag",
  one: {
    object: objCleaningJob,
    metadata: {
      apiName: "jobSafetyConcerns",
      displayName: "jobSafetyConcerns",
      pluralDisplayName: "jobSafetyConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyConcern,
    metadata: {
      apiName: "concernJobs",
      displayName: "concernJobs",
      pluralDisplayName: "concernJobs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEquipmentAssignment = defineLink({
  apiName: "equipmentAssignment",
  one: {
    object: objCleaningCrew,
    metadata: {
      apiName: "crewEquipment",
      displayName: "crewEquipment",
      pluralDisplayName: "crewEquipment",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCleaningEquipment,
    metadata: {
      apiName: "equipmentCrews",
      displayName: "equipmentCrews",
      pluralDisplayName: "equipmentCrews",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionDispatchCleaningCrew = defineCreateObjectAction({
  objectType: objCleaningJob,
  apiName: "dispatch-cleaning-crew",
  displayName: "Dispatch Cleaning Crew",
  description: "Assign an available cleaning crew to a pending job, validating certification match and availability window before dispatch.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jobCode: reqStr(),
    siteName: reqStr(),
    scheduledStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcern,
  apiName: "flag-safety-concern",
  displayName: "Flag Safety Concern",
  description: "Create a new safety concern record linked to an active job, capturing concern type, severity, and reporter details.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernType: reqStr(),
    severity: reqStr(),
    reportedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceChemicalOrder = defineCreateObjectAction({
  objectType: objChemicalSupplyOrder,
  apiName: "place-chemical-order",
  displayName: "Place Chemical Supply Order",
  description: "Initiate a new chemical or equipment supply order against a registered vendor, enforcing hazmat certification checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderCode: reqStr(),
    vendorName: reqStr(),
    orderDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteCleaningJob = defineCreateObjectAction({
  objectType: objCleaningJob,
  apiName: "complete-cleaning-job",
  displayName: "Complete Cleaning Job",
  description: "Mark a job as completed, record final completion metrics, and trigger post-job safety review if hazardous materials were used.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jobCode: reqStr(),
    siteName: reqStr(),
    scheduledStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleEquipmentInspection = defineCreateObjectAction({
  objectType: objCleaningEquipment,
  apiName: "schedule-equipment-inspection",
  displayName: "Schedule Equipment Inspection",
  description: "Set or update the next inspection due date for a piece of cleaning equipment and log the inspection outcome.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    equipmentTag: reqStr(),
    equipmentType: reqStr(),
    lastInspection: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
