import { healthSort } from "../app";

test('checking the sorting', () => {
    const sortedUnits = [
        {'name': 'маг', 'health': 100},
        {'name': 'лучник', 'health': 80},
        {'name': 'мечник', 'health': 10},
      ]; 
    const units = [
        {'name': 'мечник', 'health': 10},
        {'name': 'маг', 'health': 100},
        {'name': 'лучник', 'health': 80},
    ];  
    expect(healthSort(units)).toEqual(sortedUnits);
});

test('expect that A does not "===" B', () => {
    const sortedUnits = [
        {'name': 'маг', 'health': 100},
        {'name': 'лучник', 'health': 80},
        {'name': 'мечник', 'health': 10},
      ]; 
    const units = [
        {'name': 'мечник', 'health': 10},
        {'name': 'маг', 'health': 100},
        {'name': 'лучник', 'health': 80},
    ];  
    expect(healthSort(units)).not.toBe(sortedUnits);
});




 
