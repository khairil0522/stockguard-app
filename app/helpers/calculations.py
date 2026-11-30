import itertools
from datetime import datetime


class Calculations:
    def subtract_months(self, date: datetime, months: int) -> datetime:
        year = date.year
        month = date.month - months

        while month <= 0:
            month += 12
            year -= 1

        return date.replace(
            year=year,
            month=month,
            day=1,
        )


    def calculate_trend(self, chart: list[dict]) -> str:
        if len(chart) < 2:
            return "stable"

        increases = 0
        decreases = 0

        for previous, current in itertools.pairwise(chart):
            if current["total_units"] > previous["total_units"]:
                increases += 1
            elif current["total_units"] < previous["total_units"]:
                decreases += 1

        if increases > decreases:
            return "increasing"

        if decreases > increases:
            return "decreasing"

        return "stable"

calculator = Calculations()