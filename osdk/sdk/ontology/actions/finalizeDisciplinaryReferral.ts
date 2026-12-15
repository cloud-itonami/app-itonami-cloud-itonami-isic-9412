import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace finalizeDisciplinaryReferral {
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
    externalBodyName: {
      displayName: 'ExternalBodyName';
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
    isFinalized: {
      displayName: 'IsFinalized';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    referralDate: {
      displayName: 'ReferralDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    referralReason: {
      displayName: 'ReferralReason';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Marks a disciplinary referral as finalized after external body review is complete.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly externalBodyName: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFinalized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly referralDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly referralReason: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a disciplinary referral as finalized after external body review is complete.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: finalizeDisciplinaryReferral.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<finalizeDisciplinaryReferral.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a disciplinary referral as finalized after external body review is complete.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} externalBodyName
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFinalized]
 * @param {ActionParam.PrimitiveType<"timestamp">} referralDate
 * @param {ActionParam.PrimitiveType<"string">} referralReason
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface finalizeDisciplinaryReferral extends ActionDefinition<finalizeDisciplinaryReferral.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'finalizeDisciplinaryReferral';
    description: 'Marks a disciplinary referral as finalized after external body review is complete.';
    displayName: 'Finalize Disciplinary Referral';
    modifiedEntities: {
      DisciplinaryReferral: {
        created: true;
        modified: false;
      };
    };
    parameters: finalizeDisciplinaryReferral.ParamsDefinition;
    rid: 'ri.action.finalize-disciplinary-referral';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'finalize-disciplinary-referral';

    signatures: finalizeDisciplinaryReferral.Signatures;
  };
  apiName: 'finalizeDisciplinaryReferral';
  type: 'action';
  unsanitizedApiName: 'finalize-disciplinary-referral';
  osdkMetadata: typeof $osdkMetadata;
}

export const finalizeDisciplinaryReferral: finalizeDisciplinaryReferral = {
  apiName: 'finalizeDisciplinaryReferral',
  type: 'action',
  unsanitizedApiName: 'finalize-disciplinary-referral',
  osdkMetadata: $osdkMetadata,
};
