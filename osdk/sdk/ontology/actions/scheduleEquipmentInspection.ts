import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleEquipmentInspection {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    equipmentTag: {
      displayName: 'EquipmentTag';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    equipmentType: {
      displayName: 'EquipmentType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastInspection: {
      displayName: 'LastInspection';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    nextInspectionDue: {
      displayName: 'NextInspectionDue';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    operationalHours: {
      displayName: 'OperationalHours';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Set or update the next inspection due date for a piece of cleaning equipment and log the inspection outcome.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly equipmentTag: ActionParam.PrimitiveType<'string'>;

    readonly equipmentType: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOperational?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastInspection: ActionParam.PrimitiveType<'timestamp'>;

    readonly nextInspectionDue?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly operationalHours?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Set or update the next inspection due date for a piece of cleaning equipment and log the inspection outcome.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleEquipmentInspection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleEquipmentInspection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Set or update the next inspection due date for a piece of cleaning equipment and log the inspection outcome.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} equipmentTag
 * @param {ActionParam.PrimitiveType<"string">} equipmentType
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOperational]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastInspection
 * @param {ActionParam.PrimitiveType<"timestamp">} [nextInspectionDue]
 * @param {ActionParam.PrimitiveType<"double">} [operationalHours]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleEquipmentInspection extends ActionDefinition<scheduleEquipmentInspection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleEquipmentInspection';
    description: 'Set or update the next inspection due date for a piece of cleaning equipment and log the inspection outcome.';
    displayName: 'Schedule Equipment Inspection';
    modifiedEntities: {
      CleaningEquipment: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleEquipmentInspection.ParamsDefinition;
    rid: 'ri.action.schedule-equipment-inspection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-equipment-inspection';

    signatures: scheduleEquipmentInspection.Signatures;
  };
  apiName: 'scheduleEquipmentInspection';
  type: 'action';
  unsanitizedApiName: 'schedule-equipment-inspection';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleEquipmentInspection: scheduleEquipmentInspection = {
  apiName: 'scheduleEquipmentInspection',
  type: 'action',
  unsanitizedApiName: 'schedule-equipment-inspection',
  osdkMetadata: $osdkMetadata,
};
