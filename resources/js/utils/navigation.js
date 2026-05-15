export function isNavigationItemActive(item, currentRouteName, current = '') {
    if (current && current === item.label) {
        return true;
    }

    return item.match?.some((pattern) => currentRouteName?.startsWith(pattern)) || false;
}
