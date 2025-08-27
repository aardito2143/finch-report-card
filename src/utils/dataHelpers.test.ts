import { flattenObject, extractAllKeys } from './dataHelpers';

describe('Data Helper Functions', () => {
  describe('flattenObject', () => {
    test('flattens simple object', () => {
      const input = { name: 'John', age: 30 };
      const expected = { name: 'John', age: '30' };
      
      expect(flattenObject(input)).toEqual(expected);
    });
    
    test('flattens nested object with dot notation', () => {
      const input = { 
        person: { 
          name: 'John',
          contact: {
            email: 'john@example.com'
          }
        },
        active: true
      };
      
      const expected = {
        'person.name': 'John',
        'person.contact.email': 'john@example.com',
        'active': 'true'
      };
      
      expect(flattenObject(input)).toEqual(expected);
    });
    
    test('handles arrays by converting to JSON strings', () => {
      const input = {
        name: 'John',
        hobbies: ['reading', 'cycling']
      };
      
      const expected = {
        name: 'John',
        hobbies: JSON.stringify(['reading', 'cycling'])
      };
      
      expect(flattenObject(input)).toEqual(expected);
    });
    
    test('handles null and undefined values', () => {
      const input = {
        name: 'John',
        middleName: null,
        title: undefined
      };
      
      const expected = {
        name: 'John',
        middleName: '',
        title: ''
      };
      
      expect(flattenObject(input)).toEqual(expected);
    });
  });
  
  describe('extractAllKeys', () => {
    test('extracts all unique keys from an array of objects', () => {
      const input = [
        { id: 1, name: 'John' },
        { id: 2, name: 'Jane', email: 'jane@example.com' },
        { id: 3, phone: '123-456-7890' }
      ];
      
      const expected = ['id', 'name', 'email', 'phone'];
      const result = extractAllKeys(input);
      
      // Check that all expected keys are in the result (order doesn't matter)
      expect(result).toHaveLength(expected.length);
      expected.forEach(key => {
        expect(result).toContain(key);
      });
    });
    
    test('returns empty array for empty input', () => {
      expect(extractAllKeys([])).toEqual([]);
    });
  });
});