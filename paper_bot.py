"""
AI XAUUSD GPT - educational paper-trading example.
No broker connection, no live orders, no real-money trading.
Run: python paper_bot.py
"""
def analyze(previous, current, support, resistance):
    if support >= resistance:
        raise ValueError("Support must be below resistance")
    change_pct = (current - previous) / previous * 100
    if change_pct > 0:
        trend = "UP"
    elif change_pct < 0:
        trend = "DOWN"
    else:
        trend = "SIDEWAYS"
    distance_support = abs(current - support)
    distance_resistance = abs(resistance - current)
    if distance_support < distance_resistance:
        location = "CLOSER_TO_SUPPORT"
    elif distance_resistance < distance_support:
        location = "CLOSER_TO_RESISTANCE"
    else:
        location = "MID_RANGE"
    return {
        "trend": trend,
        "change_percent": round(change_pct, 4),
        "location": location,
        "mode": "PAPER_ONLY"
    }

if __name__ == "__main__":
    print("XAUUSD educational paper bot — no live trading")
    try:
        prev = float(input("Previous price: "))
        current = float(input("Current price: "))
        support = float(input("Support: "))
        resistance = float(input("Resistance: "))
        if prev <= 0:
            raise ValueError("Previous price must be positive")
        print(analyze(prev, current, support, resistance))
    except ValueError as exc:
        print("Input error:", exc)
