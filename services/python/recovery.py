import json
import os
import sys

from itsdangerous import URLSafeTimedSerializer


def redeem(token, signing_key):
    serializer = URLSafeTimedSerializer(signing_key, salt="account-recovery")
    payload = serializer.loads(token, max_age=300)
    return {"account_id": payload["account_id"], "action": "reset_password"}


if __name__ == "__main__":
    print(json.dumps(redeem(sys.argv[1], os.environ["RECOVERY_SIGNING_KEY"])))
