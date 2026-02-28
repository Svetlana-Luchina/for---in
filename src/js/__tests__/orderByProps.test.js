import { orderByProps } from '../orderByProps';

describe('orderByProps', () => {
  test('должен сортировать согласно порядку и по алфавиту', () => {
    const obj = { name: 'мечник', health: 10, level: 2, attack: 80, defence: 40 };
    const order = ['name', 'level'];
    const expected = [
      { key: 'name', value: 'мечник' },
      { key: 'level', value: 2 },
      { key: 'attack', value: 80 },
      { key: 'defence', value: 40 },
      { key: 'health', value: 10 },
    ];
    expect(orderByProps(obj, order)).toEqual(expected);
  });

  test('должен корректно обрабатывать случай, когда в объекте нет ключей из порядка', () => {
    const obj = { a: 1, c: 3, b: 2 };
    const order = ['x', 'y'];
    const expected = [
      { key: 'a', value: 1 },
      { key: 'b', value: 2 },
      { key: 'c', value: 3 },
    ];
    expect(orderByProps(obj, order)).toEqual(expected);
  });

  test('должен корректно обрабатывать случай, когда порядок пуст', () => {
    const obj = { b: 2, a: 1 };
    const order = [];
    const expected = [
      { key: 'a', value: 1 },
      { key: 'b', value: 2 },
    ];
    expect(orderByProps(obj, order)).toEqual(expected);
  });

  test('должен корректно обрабатывать случай с повторяющимися ключами в порядке (учитывать только первое вхождение)', () => {
    const obj = { name: 'мечник', level: 2 };
    const order = ['level', 'level'];
    const expected = [
      { key: 'level', value: 2 },
      { key: 'name', value: 'мечник' },
    ];
    expect(orderByProps(obj, order)).toEqual(expected);
  });

  test('должен игнорировать ключи порядка, которых нет в объекте', () => {
    const obj = { name: 'мечник', health: 10 };
    const order = ['name', 'level', 'attack'];
    const expected = [
      { key: 'name', value: 'мечник' },
      { key: 'health', value: 10 },
    ];
    expect(orderByProps(obj, order)).toEqual(expected);
  });
});