<?php
echo "PHP is working!";
?>
```

Then visit:
```
http://localhost/bank_api/test.php
```

**What do you see?**
- ✅ "PHP is working!" → Apache is running!
- ❌ Error or nothing → Apache is not running or folder is wrong

---

## 🔧 **If Apache won't start:**

Sometimes port 80 is already in use. Here's how to fix it:

1. In XAMPP Control Panel, click **Config** next to Apache
2. Click **httpd.conf**
3. Find this line (around line 60):
```
   Listen 80
```
4. Change it to:
```
   Listen 8080