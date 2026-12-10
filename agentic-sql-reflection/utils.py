
import sqlite3
import pandas as pd

DB_PATH = "products.db"


def create_transactions_db():
    """Create the products database and insert sample transactions."""

    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS transactions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            product_id INTEGER,
            product_name TEXT,
            brand TEXT,
            category TEXT,
            color TEXT,
            action TEXT,
            qty_delta INTEGER,
            unit_price REAL,
            notes TEXT,
            ts DATETIME
        )
    """)

    cursor.execute("SELECT COUNT(*) FROM transactions")

    if cursor.fetchone()[0] == 0:
        sample_data = [
            (101, "Laptop", "Dell", "Electronics", "Black",
             "insert", 20, 800, "Initial stock", "2026-01-01"),

            (101, "Laptop", "Dell", "Electronics", "Black",
             "sale", -5, 800, "Customer sales", "2026-01-05"),

            (102, "Mouse", "Logitech", "Accessories", "Blue",
             "insert", 50, 25, "Initial stock", "2026-01-02"),

            (102, "Mouse", "Logitech", "Accessories", "Blue",
             "sale", -10, 25, "Customer sales", "2026-01-06"),

            (103, "Keyboard", "HP", "Accessories", "Black",
             "insert", 30, 40, "Initial stock", "2026-01-03"),

            (103, "Keyboard", "HP", "Accessories", "Black",
             "sale", -8, 40, "Customer sales", "2026-01-07")
        ]

        cursor.executemany("""
            INSERT INTO transactions (
                product_id, product_name, brand, category,
                color, action, qty_delta, unit_price, notes, ts
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, sample_data)

    conn.commit()
    conn.close()

    print("Database created successfully!")


def get_schema(db_path=DB_PATH):
    """Extract the database table schema."""

    conn = sqlite3.connect(db_path)

    cursor = conn.cursor()
    cursor.execute("PRAGMA table_info(transactions)")

    columns = cursor.fetchall()

    schema = "Table name: transactions\n"

    for column in columns:
        schema += f"{column[1]} ({column[2]})\n"

    conn.close()

    return schema


def execute_sql(sql_query, db_path=DB_PATH):
    """Execute a read-only SQL query and return a DataFrame."""

    conn = sqlite3.connect(f"file:{db_path}?mode=ro", uri=True)

    try:
        if not sql_query.strip().lower().startswith("select"):
            raise ValueError("Only SELECT queries are permitted.")

        result = pd.read_sql_query(sql_query, conn)
        return result

    finally:
        conn.close()
