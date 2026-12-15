import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace placeChemicalOrder {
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    expectedDelivery: {
      displayName: 'ExpectedDelivery';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isHazmatCertified: {
      displayName: 'IsHazmatCertified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    orderCode: {
      displayName: 'OrderCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    orderDate: {
      displayName: 'OrderDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    totalCost: {
      displayName: 'TotalCost';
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
    vendorName: {
      displayName: 'VendorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Initiate a new chemical or equipment supply order against a registered vendor, enforcing hazmat certification checks.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expectedDelivery?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isHazmatCertified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly orderCode: ActionParam.PrimitiveType<'string'>;

    readonly orderDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly totalCost?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vendorName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiate a new chemical or equipment supply order against a registered vendor, enforcing hazmat certification checks.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: placeChemicalOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<placeChemicalOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiate a new chemical or equipment supply order against a registered vendor, enforcing hazmat certification checks.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expectedDelivery]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isHazmatCertified]
 * @param {ActionParam.PrimitiveType<"string">} orderCode
 * @param {ActionParam.PrimitiveType<"timestamp">} orderDate
 * @param {ActionParam.PrimitiveType<"double">} [totalCost]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vendorName
 */
export interface placeChemicalOrder extends ActionDefinition<placeChemicalOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'placeChemicalOrder';
    description: 'Initiate a new chemical or equipment supply order against a registered vendor, enforcing hazmat certification checks.';
    displayName: 'Place Chemical Supply Order';
    modifiedEntities: {
      ChemicalSupplyOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: placeChemicalOrder.ParamsDefinition;
    rid: 'ri.action.place-chemical-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'place-chemical-order';

    signatures: placeChemicalOrder.Signatures;
  };
  apiName: 'placeChemicalOrder';
  type: 'action';
  unsanitizedApiName: 'place-chemical-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const placeChemicalOrder: placeChemicalOrder = {
  apiName: 'placeChemicalOrder',
  type: 'action',
  unsanitizedApiName: 'place-chemical-order',
  osdkMetadata: $osdkMetadata,
};
