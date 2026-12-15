import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateComplianceScore {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    applicantName: {
      displayName: 'ApplicantName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    complianceScore: {
      displayName: 'ComplianceScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isGhaResident: {
      displayName: 'IsGhaResident';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    reviewStatus: {
      displayName: 'ReviewStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    submissionDate: {
      displayName: 'SubmissionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    tinNumber: {
      displayName: 'TinNumber';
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
   * Runs the active governor policies against an application to compute and assign a compliance score.
   */
  export interface Params {
    readonly applicantName: ActionParam.PrimitiveType<'string'>;

    readonly complianceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isGhaResident?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly reviewStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly submissionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly tinNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs the active governor policies against an application to compute and assign a compliance score.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateComplianceScore.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateComplianceScore.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs the active governor policies against an application to compute and assign a compliance score.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} applicantName
 * @param {ActionParam.PrimitiveType<"double">} [complianceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isGhaResident]
 * @param {ActionParam.PrimitiveType<"string">} [reviewStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} submissionDate
 * @param {ActionParam.PrimitiveType<"string">} tinNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateComplianceScore extends ActionDefinition<evaluateComplianceScore.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateComplianceScore';
    description: 'Runs the active governor policies against an application to compute and assign a compliance score.';
    displayName: 'Evaluate Compliance Score';
    modifiedEntities: {
      MarketEntryApplication: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateComplianceScore.ParamsDefinition;
    rid: 'ri.action.evaluate-compliance-score';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-compliance-score';

    signatures: evaluateComplianceScore.Signatures;
  };
  apiName: 'evaluateComplianceScore';
  type: 'action';
  unsanitizedApiName: 'evaluate-compliance-score';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateComplianceScore: evaluateComplianceScore = {
  apiName: 'evaluateComplianceScore',
  type: 'action',
  unsanitizedApiName: 'evaluate-compliance-score',
  osdkMetadata: $osdkMetadata,
};
