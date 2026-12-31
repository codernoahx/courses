def main():
    for _ in range(int(input())):
        ticket = list(map(int, list(input())))
        if sum(ticket[:3]) == sum(ticket[3:]):
            print("YES")
        else:
            print("NO")


if __name__ == "__main__":
    main()
