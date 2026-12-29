def main():
    for _ in range(int(input())):
        n, m = map(int, input().split())
        x, y = map(int, input().split())
        # x is 1 or n means the uranium is in first or last row
        # y is 1 or m means the uranium is in first column or last column
        if x == 1 or y == 1 or x == n or y == m:
            print("Alice")
        # else uranium doesn't lie in the outer cells
        else:
            # 5 of those cells are 4 cells are neighbors and 1 uranium cell
            # if there are n * m cells, n * m - 5  will not expose uranium for other player
            # Given alice eats the first cell, if n * m - 5 is odd which means alice will eat the
            # last cell which won't expose the uranium. Since even - odd is odd, we can omit - 5.
            # Because even cell count indicates an odd non exposing cells, which favors alice since
            # she started first. Alice will get odd turns
            # second condition (right side of or) == first condition (left side of or)
            # They both are same condition, impyling the same thing
            if (n * m) % 2 == 0 or (n * m - 5) % 2 != 0:
                print("Alice")
            # An n * m odd means n * m - 5 will be even which favors bob since he will start second and will consume
            # the last cell which won't expose the uranium. Since, odd - odd is eve, we can omit - 5.
            # Bob will get even turns
            else:
                print("Bob")


if __name__ == "__main__":
    main()
