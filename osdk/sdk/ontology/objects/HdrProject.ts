import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MediaAsset } from './MediaAsset.js';
import type { SplineInterval } from './SplineInterval.js';
import type { BrowserPreviewSession } from './BrowserPreviewSession.js';
import type { ThemeDefinition } from './ThemeDefinition.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace HdrProject {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'inputSpace'
    | 'masteringLuminance'
    | 'maxCll'
    | 'outputPrimaries'
    | 'projectName'
    | 'transferFunction'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assets: MediaAsset.ObjectSet;
    readonly previewSessions: BrowserPreviewSession.ObjectSet;
    readonly splines: SplineInterval.ObjectSet;
    readonly theme: ThemeDefinition.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InputSpace'
     */
    readonly inputSpace: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MasteringLuminance'
     */
    readonly masteringLuminance: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaxCll'
     */
    readonly maxCll: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OutputPrimaries'
     */
    readonly outputPrimaries: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProjectName'
     */
    readonly projectName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TransferFunction'
     */
    readonly transferFunction: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<HdrProject, HdrProject.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HdrProject.Props = keyof HdrProject.Props,
  > = $Osdk.Instance<HdrProject, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HdrProject.Props = keyof HdrProject.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface HdrProject extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'HdrProject';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: HdrProject.ObjectSet;
    props: HdrProject.Props;
    linksType: HdrProject.Links;
    strictProps: HdrProject.StrictProps;
    requiredProps: 'entityId';
    apiName: 'HdrProject';
    description: 'A color-managed editing project with OCIO/HDR authority metadata including input space, output primaries, transfer function, and mastering-display configuration.';
    displayName: 'HDR Project';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      assets: $ObjectMetadata.Link<MediaAsset, true>;
      previewSessions: $ObjectMetadata.Link<BrowserPreviewSession, true>;
      splines: $ObjectMetadata.Link<SplineInterval, true>;
      theme: $ObjectMetadata.Link<ThemeDefinition, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InputSpace'
       */
      inputSpace: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MasteringLuminance'
       */
      masteringLuminance: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaxCll'
       */
      maxCll: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OutputPrimaries'
       */
      outputPrimaries: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProjectName'
       */
      projectName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TransferFunction'
       */
      transferFunction: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.HdrProject';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const HdrProject = {
  type: 'object',
  apiName: 'HdrProject',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.HdrProject',
  },
} satisfies HdrProject & { internalDoNotUseMetadata: { rid: string } } as HdrProject;
