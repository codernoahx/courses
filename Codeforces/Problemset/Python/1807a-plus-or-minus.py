def main():
    for _ in range(int(input())):
        a, b, c = map(int, input().split())
        if a + b == c:
            print("+")
        else:
            print("-")


if __name__ == "__main__":
    main()
