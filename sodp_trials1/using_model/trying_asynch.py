#!/usr/bin/env python3
import asyncio
from asyncio import run

async def count5():
    print("started_count5")
    await asyncio.sleep(5)
    return("finished counting to 5")
async def count10():
    print("started_count10")
    await asyncio.sleep(10)
    return("finished counting to 10")

async def main():
    task1 = asyncio.create_task(count10())
    task = asyncio.create_task(count5())
    print("Fetching ...")
    print(await task1)
    print(await task)

if(__name__=="__main__"):
    run(main())
