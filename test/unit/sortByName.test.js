const sorting = require("../../app");

describe("Books names test suit", () => {
  test("сортировка по возрастанию", () => {
    const input = [
      "Гарри Поттер",
      "Властелин Колец",
      "Волшебник изумрудного города",
    ];
    const expected = [
      "Властелин Колец",
      "Волшебник изумрудного города",
      "Гарри Поттер",
    ];

    const output = sorting.sortByName(input);

    expect(output).toEqual(expected);
  });

  test("не меняет верный список", () => {
    const input = [
      "Властелин Колец",
      "Волшебник изумрудного города",
      "Гарри Поттер",
    ];
    const expected = [
      "Властелин Колец",
      "Волшебник изумрудного города",
      "Гарри Поттер",
    ];

    const output = sorting.sortByName(input);

    expect(output).toEqual(expected);
  });

  test("пустой массив", () => {
    const input = [];
    const expected = [];
    const output = sorting.sortByName(input);

    expect(output).toEqual(expected);
  });

  test("задвоение книг не сбивает список", () => {
    const input = ["Властелин Колец", "Властелин Колец", "Гарри Поттер"];
    const expected = ["Властелин Колец", "Властелин Колец", "Гарри Поттер"];

    const output = sorting.sortByName(input);

    expect(output).toEqual(expected);
  });
});
