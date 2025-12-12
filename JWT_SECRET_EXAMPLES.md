# JWT Secret Key Examples

## What is JWT_SECRET?

The `JWT_SECRET` is used to sign and verify JSON Web Tokens. It should be:
- **Long** (at least 32 characters, preferably 64+)
- **Random** (hard to guess)
- **Secret** (never share it publicly)

## Example Secret Keys

### Option 1: Random String (Recommended)
```env
JWT_SECRET=a7f3b9c2d4e6f8a1b3c5d7e9f0a2b4c6d8e0f2a4b6c8d0e2f4a6b8c0d2e4f6a8b0
```

### Option 2: UUID-based
```env
JWT_SECRET=9f8e7d6c5b4a3928-1f2e3d4c5b6a7988-7f6e5d4c3b2a1908-9f8e7d6c5b4a3928
```

### Option 3: Mixed Characters
```env
JWT_SECRET=MySuperSecretKey2024!@#$%^&*()_+{}[]|:;<>?,./-=~`
```

### Option 4: Generate Your Own

**In PowerShell:**
```powershell
-join ((65..90) + (97..122) + (48..57) | Get-Random -Count 64 | ForEach-Object {[char]$_})
```

**In Node.js (if you have it):**
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

**Online Generator:**
- Visit: https://randomkeygen.com/
- Use a "CodeIgniter Encryption Keys" (256-bit)

## Quick Copy-Paste Examples

**For Development (64 characters):**
```
JWT_SECRET=dev_secret_key_12345678901234567890123456789012345678901234567890
```

**For Production (use a strong random one):**
```
JWT_SECRET=8f7a6b5c4d3e2f1a0b9c8d7e6f5a4b3c2d1e0f9a8b7c6d5e4f3a2b1c0d9e8f7a6b5c4d
```

## Important Notes

1. **Never commit `.env` to Git** - It's already in `.gitignore`
2. **Use different secrets** for development and production
3. **Change it** if you suspect it's been compromised
4. **Keep it secret** - Don't share it in screenshots or public places

## Your .env File Should Look Like:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=event_planner
JWT_SECRET=8f7a6b5c4d3e2f1a0b9c8d7e6f5a4b3c2d1e0f9a8b7c6d5e4f3a2b1c0d9e8f7a6b5c4d
JWT_EXPIRES_IN=7d
PORT=4000
```

Replace `your_mysql_password` with your actual MySQL password!






