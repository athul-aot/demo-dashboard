import Keycloak from 'keycloak-js';

const keycloakConfig = {
    url: import.meta.env.VITE_KEYCLOAK_URL,
    realm: import.meta.env.VITE_KEYCLOAK_REALM,
    clientId: import.meta.env.VITE_KEYCLOAK_CLIENT_ID,
};

const keycloak = new Keycloak(keycloakConfig);

/**
 * Initialize Keycloak and handle silent checking of session
 * @returns {Promise<boolean>} Authenticated status
 */
export const initKeycloak = (onAuthenticatedCallback) => {
    keycloak
        .init({
            onLoad: 'check-sso',
            silentCheckSsoRedirectUri: window.location.origin + '/silent-check-sso.html',
            pkceMethod: 'S256',
        })
        .then((authenticated) => {
            if (authenticated) {
                onAuthenticatedCallback();
            }
        })
        .catch((err) => {
            console.error('Keycloak initialization failed:', err);
        });
};

export const doLogin = () => keycloak.login();
export const doLogout = () => keycloak.logout();
export const getToken = () => keycloak.token;
export const isLoggedIn = () => !!keycloak.token;
export const updateToken = (successCallback) =>
    keycloak.updateToken(5).then(successCallback).catch(doLogin);
export const getUsername = () => keycloak.tokenParsed?.preferred_username;
export const hasRole = (roles) => roles.some((role) => keycloak.hasRealmRole(role));

export default keycloak;
