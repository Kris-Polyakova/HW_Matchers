export function healthSort(units) {
    return units.sort((a, b) => b['health'] - a['health']);
}
