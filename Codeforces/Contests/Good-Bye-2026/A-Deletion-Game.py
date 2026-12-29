def main():
    for _ in range(int(input())):
        n = int(input()) - 1
        nums = list(map(int, input().split()))
        erasable = 0
        while n >= 0:
            l, r = 0, n - 1
            while l <= r:
                if nums[l] + nums[r] == nums[n]:
                    erasable += 1
                    break
                elif nums[l] + nums[r] < nums[n]:
                    l += 1
                else:
                    r -= 1
            n -= 1
        print(erasable)


if __name__ == "__main__":
    main()
