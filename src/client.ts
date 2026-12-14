import {
    ConfirmTOTPEnrollment,
    DisableTOTP,
    EnrollTOTP,
    GetTOTPStatus,
    Login,
    Login2FA,
    Logout,
    ResetPassword,
    ResetPasswordUpdate
} from './auth';
import {
    CreateDevice,
    CreateDeviceMeta,
    DeleteDevice,
    DeleteDeviceMeta,
    GetDevice,
    GetDeviceMeta,
    GetDevices,
    UpdateDevice,
    UpdateDeviceMeta
} from './devicex';
import {
    CreateEdgeApp,
    CreateEdgeAppInstance,
    CreateEdgeAppVersion,
    DownloadEdgeApp,
    GetConfiguredEdgeApps,
    GetEdgeApp,
    GetEdgeAppConfigOptions,
    GetEdgeAppInstance,     GetEdgeAppOrganization,
GetEdgeAppPublisher,
    GetEdgeApps,
    GetEdgeAppVersions,
    NameEdgeAppVersion,
    RemoveEdgeAppInstance,
    UpdateEdgeApp,
    UpdateEdgeAppInstance
} from './edge_app';
import {
    CreateFileInstallation,
    CreateFileOrganization,
    DeleteFileInstallation,
    DeleteFileOrganization,
    DownloadFile,
    GetFileInstallation,
    GetFileOrganization,
    GetFilesInstallation,
    GetFilesOrganization,
    UpdateFileInstallation,
    UpdateFileOrganization
} from './file';
import {
    CreateFunction,
    CreateFunctionMeta,
    DeleteFunction,
    DeleteFunctionMeta,
    GetFunction,
    GetFunctionMeta,
    GetFunctions,
    UpdateFunction,
    UpdateFunctionMeta
} from './functionx';
import {
    CreateGatewayCredentials,
    GetGatewayRegistrationPolicy,
    ResetGatewayPassword,
    SetGatewayRegistrationPolicy
} from './gateway';
import {
    CreateInstallation, CreateInstallationMeta,
    DeleteInstallation, DeleteInstallationMeta,
    GetInstallation,
    GetInstallationByClientId, GetInstallationMeta,
    GetInstallationRow,
    GetInstallations,
    ListInstallations,
    UpdateInstallation, UpdateInstallationMeta
} from './installation';
import { GetLog, GetStatus } from './log';
import {
    CreateNotificationExecutorAdmin,
    CreateNotificationMessage,
    CreateNotificationOutput,
    DeleteNotificationExecutorAdmin,
    DeleteNotificationMessage,
    DeleteNotificationOutput,
    GetNotificationExecutorAdmin,
    GetNotificationMessage,
    GetNotificationMessages,
    GetNotificationOutput,
    GetNotificationOutputExecutor,
    GetNotificationOutputExecutors,
    GetNotificationOutputs,
    GetNotificationsExecutorsAdmin,
    SendNotification,
    UpdateNotificationExecutorAdmin,
    UpdateNotificationMessage,
    UpdateNotificationOutput
} from './notification';
import {
    ConsentOauth2Authorization,
    CreateOAuth2Client,
    DeleteOAuth2Client, DeleteUserOAuth2Consent, GetIDTokenAlgorithms,
    GetOAuth2Client,
    GetOAuth2Clients, GetOAuth2PublicClient, GetOAuth2Scopes, GetUserOAuth2Consents,
    UpdateOAuth2Client
} from './oauth2';
import {
    CreateOrganization, CreateOrganizationMeta,
    DeleteOrganization, DeleteOrganizationMeta,
    GetOrganization, GetOrganizationMeta, GetOrganizationTOTPInheritance, GetOrganizationTOTPRequirement,
    GetOrganizations,
    SetOrganizationTOTPInheritance, SetOrganizationTOTPRequirement, UpdateOrganization, UpdateOrganizationMeta
} from './organization';
import { GetPermissions } from './permission';
import { Register } from './register';
import { CreateRole, DeleteRole, GetRole, GetRoles, UpdateRole } from './role';
import { CreateSchedule, DeleteSchedule, GetSchedule, GetSchedules, UpdateSchedule } from './schedule';
import { Search } from './search';
import { CreateToken, DeleteToken, GetTokens } from './token';
import {
    CreateTopicBlacklistEntry,
    DeleteTopicBlacklistEntry,
    GetTopicBlacklist,
    GetTopicBlacklistEntry,
    UpdateTopicBlacklistEntry,
} from './topic_blacklist';
import { GetTrace } from './trace';
import type { SearchOptions, SearchResultsData } from './types';
import {
    ChangePassword,
    ChangePasswordOther,
    CreateUser,
    CreateUserMeta,
    DeleteUser, DeleteUserMeta,
    GetMe,
    GetUser,
    GetUserMeta,
    GetUsers,
    GetUserTokens,
    GetUserTOTPStatus,
    ResetUserTOTP,
    UpdateUser, UpdateUserMeta
} from './user';
import {
    CreateUserRegistrationPolicy,
    DeleteUserRegistrationPolicy,
    GetUserRegistrationPolicies,
    GetUserRegistrationPolicy,
    UpdateUserRegistrationPolicy
} from './user_registration_policy';
import { request, requestBlob, requestJson, requestNull } from './util';

export class LynxClient {
    baseURL: string;
    apiKey: string | undefined;
    bearer: boolean;

    constructor(base?: string, token?: string, bearer = false) {
        this.baseURL = base ? base.replace(/\/$/, '') : '';
        this.apiKey = token;
        this.bearer = bearer;
    }

    request = request;
    requestJson = requestJson;
    requestBlob = requestBlob;
    requestNull = requestNull;

    getBaseURL = () => this.baseURL;

    login = Login;
    login2fa = Login2FA;
    logout = Logout;
    enrollTOTP = EnrollTOTP;
    confirmTOTPEnrollment = ConfirmTOTPEnrollment;
    getTOTPStatus = GetTOTPStatus;
    disableTOTP = DisableTOTP;
    resetPassword = ResetPassword;
    resetPasswordUpdate = ResetPasswordUpdate;

    getFunctions = GetFunctions;
    getFunction = GetFunction;
    createFunction = CreateFunction;
    updateFunction = UpdateFunction;
    deleteFunction = DeleteFunction;
    getFunctionMeta = GetFunctionMeta;
    createFunctionMeta = CreateFunctionMeta;
    updateFunctionMeta = UpdateFunctionMeta;
    deleteFunctionMeta = DeleteFunctionMeta;

    getDevices = GetDevices;
    getDevice = GetDevice;
    createDevice = CreateDevice;
    updateDevice = UpdateDevice;
    deleteDevice = DeleteDevice;
    getDeviceMeta = GetDeviceMeta;
    createDeviceMeta = CreateDeviceMeta;
    updateDeviceMeta = UpdateDeviceMeta;
    deleteDeviceMeta = DeleteDeviceMeta;

    getInstallations = GetInstallations;
    getInstallationRow = GetInstallationRow;
    getInstallation = GetInstallation;
    getInstallationByClientId = GetInstallationByClientId;
    listInstallations = ListInstallations;
    createInstallation = CreateInstallation;
    updateInstallation = UpdateInstallation;
    deleteInstallation = DeleteInstallation;
    getInstallationMeta = GetInstallationMeta;
    createInstallationMeta = CreateInstallationMeta;
    updateInstallationMeta = UpdateInstallationMeta;
    deleteInstallationMeta = DeleteInstallationMeta;

    getStatus = GetStatus;
    getLog = GetLog;
    getNotificationMessages = GetNotificationMessages;
    getNotificationMessage = GetNotificationMessage;
    deleteNotificationMessage = DeleteNotificationMessage;
    getNotificationOutputs = GetNotificationOutputs;
    getNotificationOutput = GetNotificationOutput;
    createNotificationOutput = CreateNotificationOutput;
    updateNotificationOutput = UpdateNotificationOutput;
    deleteNotificationOutput = DeleteNotificationOutput;
    getNotificationOutputExecutors = GetNotificationOutputExecutors;
    getNotificationOutputExecutor = GetNotificationOutputExecutor;
    sendNotification = SendNotification;
    getNotificationsExecutorsAdmin = GetNotificationsExecutorsAdmin;
    getNotificationExecutorAdmin = GetNotificationExecutorAdmin;
    createNotificationExecutorAdmin = CreateNotificationExecutorAdmin;
    updateNotificationExecutorAdmin = UpdateNotificationExecutorAdmin;
    deleteNotificationExecutorAdmin = DeleteNotificationExecutorAdmin;

    getOrganizations = GetOrganizations;
    getOrganization = GetOrganization;
    getOrganizationTOTPRequirement = GetOrganizationTOTPRequirement;
    getOrganizationTOTPInheritance = GetOrganizationTOTPInheritance;
    createOrganization = CreateOrganization;
    updateOrganization = UpdateOrganization;
    setOrganizationTOTPRequirement = SetOrganizationTOTPRequirement;
    setOrganizationTOTPInheritance = SetOrganizationTOTPInheritance;
    deleteOrganization = DeleteOrganization;
    getOrganizationMeta = GetOrganizationMeta;
    createOrganizationMeta = CreateOrganizationMeta;
    updateOrganizationMeta = UpdateOrganizationMeta;
    deleteOrganizationMeta = DeleteOrganizationMeta;

    createNotificationMessage = CreateNotificationMessage;
    updateNotificationMessage = UpdateNotificationMessage;

    getSchedules = GetSchedules;
    getSchedule = GetSchedule;
    createSchedule = CreateSchedule;
    updateSchedule = UpdateSchedule;
    deleteSchedule = DeleteSchedule;

    getMe = GetMe;
    getUser = GetUser;
    getUsers = GetUsers;
    getUserTokens = GetUserTokens;
    getUserTOTPStatus = GetUserTOTPStatus;
    resetUserTOTP = ResetUserTOTP;
    createUser = CreateUser;
    updateUser = UpdateUser;
    deleteUser = DeleteUser;
    changePassword = ChangePassword;
    changePasswordOther = ChangePasswordOther;
    getUserMeta = GetUserMeta;
    createUserMeta = CreateUserMeta;
    updateUserMeta = UpdateUserMeta;
    deleteUserMeta = DeleteUserMeta;

    getEdgeApps = GetEdgeApps;
    getEdgeApp = GetEdgeApp;
    getEdgeAppPublisher = GetEdgeAppPublisher;
    createEdgeApp = CreateEdgeApp;
    updateEdgeApp = UpdateEdgeApp;
    getEdgeAppVersions = GetEdgeAppVersions;
    createEdgeAppVersion = CreateEdgeAppVersion;
    nameEdgeAppVersion = NameEdgeAppVersion;
    getEdgeAppConfigOptions = GetEdgeAppConfigOptions;
    getConfiguredEdgeApps = GetConfiguredEdgeApps;
    getEdgeAppInstance = GetEdgeAppInstance;
    createEdgeAppInstance = CreateEdgeAppInstance;
    updateEdgeAppInstance = UpdateEdgeAppInstance;
    removeEdgeAppInstance = RemoveEdgeAppInstance;
    downloadEdgeApp = DownloadEdgeApp;
    getEdgeAppOrganization = GetEdgeAppOrganization;

    getRoles = GetRoles;
    getRole = GetRole;
    createRole = CreateRole;
    updateRole = UpdateRole;
    deleteRole = DeleteRole;

    getPermissions = GetPermissions;

    createToken = CreateToken;
    deleteToken = DeleteToken;
    getTokens = GetTokens;

    getGatewayRegistrationPolicy = GetGatewayRegistrationPolicy;
    setGatewayRegistrationPolicy = SetGatewayRegistrationPolicy;
    resetGatewayPassword = ResetGatewayPassword;
    createGatewayCredentials = CreateGatewayCredentials;

    getUserRegistrationPolicies = GetUserRegistrationPolicies;
    getUserRegistrationPolicy = GetUserRegistrationPolicy;
    createUserRegistrationPolicy = CreateUserRegistrationPolicy;
    deleteUserRegistrationPolicy = DeleteUserRegistrationPolicy;
    updateUserRegistrationPolicy = UpdateUserRegistrationPolicy;

    getFilesInstallation = GetFilesInstallation;
    getFilesOrganization = GetFilesOrganization;
    getFileInstallation = GetFileInstallation;
    getFileOrganization = GetFileOrganization;
    createFileInstallation = CreateFileInstallation;
    createFileOrganization = CreateFileOrganization;
    updateFileInstallation = UpdateFileInstallation;
    updateFileOrganization = UpdateFileOrganization;
    deleteFileInstallation = DeleteFileInstallation;
    deleteFileOrganization = DeleteFileOrganization;
    downloadFile = DownloadFile;

    getTrace = GetTrace;

    register = Register;

    getTopicBlacklist = GetTopicBlacklist;
    getTopicBlacklistEntry = GetTopicBlacklistEntry;
    createTopicBlacklistEntry = CreateTopicBlacklistEntry;
    updateTopicBlacklistEntry = UpdateTopicBlacklistEntry;
    deleteTopicBlacklistEntry = DeleteTopicBlacklistEntry;

    deleteOAuth2Client = DeleteOAuth2Client;
    getOAuth2Clients = GetOAuth2Clients;
    getOAuth2Client = GetOAuth2Client;
    getOAuth2PublicClient = GetOAuth2PublicClient;
    createOAuth2Client = CreateOAuth2Client;
    updateOAuth2Client = UpdateOAuth2Client;
    getOAuth2Scopes = GetOAuth2Scopes;
    getIDTokenAlgorithms = GetIDTokenAlgorithms;

    consentOAuth2Authorization = ConsentOauth2Authorization;
    getUserOAuth2Consents = GetUserOAuth2Consents;
    deleteUserOAuth2Consent = DeleteUserOAuth2Consent;

    /**
     * Performs a search across various resource types based on query, types, and metadata.
     * @param options - Search parameters including query term, types, metadata filters, limit, and offset.
     * @returns A promise that resolves with the search results.
     */
    search: (options: SearchOptions) => Promise<SearchResultsData> = Search;
}
