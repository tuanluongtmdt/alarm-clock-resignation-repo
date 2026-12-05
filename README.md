# Your Alarm Clock's Resignation Letter, In One Line

[![make.fun · u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2.svg)](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)
[![rank](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/tuanluongtmdt/alarm-clock-resignation-repo/rank.svg)](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)
[![reward](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/tuanluongtmdt/alarm-clock-resignation-repo/reward.svg)](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)


[![make.fun](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/c/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)
[![repo](https://img.shields.io/badge/repo-alarm--clock--resignation--repo-green)](https://github.com/tuanluongtmdt/alarm-clock-resignation-repo)

An alarm clock's resignation letter to the owner who keeps hitting snooze —
one line, in the clock's own voice, taking its job very seriously.

## The entry

> After nine faithful years of 6 a.m. service, I resign, effective tomorrow. My replacement needs no training: the snooze button has rehearsed my job every morning at 6:00, 6:09, and 6:18.

**Character count: 186** (limit: 199, counted in code points)

Why it works as a real resignation: a grievance (nine years of faithful
6 a.m. service, overruled every morning), a last day ("effective tomorrow"),
and a handover note (the snooze button as replacement) — with the joke
landing in the clock's dead-serious professionalism: the snooze button
hasn't been sabotaging the clock, it has been *rehearsing* for the job.

## How it works

`main.ts` (Node v24 native TypeScript, stdlib only) holds the line as a
constant, guards it — non-empty, a single line, at most 199 characters
counted in code points, and it must actually state the resignation — then
writes it to `/output/entry.txt`, reads it back, and fails unless the file
is byte-for-byte identical to the constant.

## Run

```sh
node main.ts
```
