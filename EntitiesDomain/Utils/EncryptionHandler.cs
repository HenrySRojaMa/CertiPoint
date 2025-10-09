using System.Security.Cryptography;
using System.Text;

namespace EntitiesDomain.Utils
{
    public static class EncryptionHandler
    {
        public static byte[] GenerateSalt(int size = 16)
        {
            using (var rng = RandomNumberGenerator.Create())
            {
                byte[] salt = new byte[size];
                rng.GetBytes(salt);
                return salt;
            }
        }

        public static string EncryptPassword(string password, ref string salt)
        {
            byte[] saltByte = [];
            if (salt == null)
            {
                saltByte = GenerateSalt();
                salt = Convert.ToBase64String(saltByte);
            }
            else saltByte = Convert.FromBase64String(salt);

            byte[] passwordBytes = Encoding.UTF8.GetBytes(password);
            byte[] saltedPassword = new byte[saltByte.Length + passwordBytes.Length];
            Buffer.BlockCopy(saltByte, 0, saltedPassword, 0, saltByte.Length);
            Buffer.BlockCopy(passwordBytes, 0, saltedPassword, saltByte.Length, passwordBytes.Length);

            using (var pbkdf2 = new Rfc2898DeriveBytes(saltedPassword, saltByte, 10000))
            {
                byte[] hashedPassword = pbkdf2.GetBytes(32);
                return Convert.ToBase64String(hashedPassword);
            }
        }

        public static string Encrypt(string text)
        {
            string key = Environment.GetEnvironmentVariable("SecurityKey");
            using (Aes aesAlg = Aes.Create())
            {
                aesAlg.Key = Encoding.UTF8.GetBytes(key.Substring(0, 32));
                aesAlg.IV = Encoding.UTF8.GetBytes(key.Substring(0, 16));

                ICryptoTransform encryptor = aesAlg.CreateEncryptor(aesAlg.Key, aesAlg.IV);

                using (MemoryStream ms = new MemoryStream())
                {
                    using (CryptoStream cs = new CryptoStream(ms, encryptor, CryptoStreamMode.Write))
                    {
                        using (StreamWriter sw = new StreamWriter(cs))
                        {
                            sw.Write(text);
                        }
                    }

                    return Convert.ToBase64String(ms.ToArray());
                }
            }
        }

        public static string Decrypt(string text)
        {
            string key = Environment.GetEnvironmentVariable("SecurityKey");
            using (Aes aesAlg = Aes.Create())
            {
                aesAlg.Key = Encoding.UTF8.GetBytes(key.Substring(0, 32));
                aesAlg.IV = Encoding.UTF8.GetBytes(key.Substring(0, 16));

                ICryptoTransform decryptor = aesAlg.CreateDecryptor(aesAlg.Key, aesAlg.IV);

                using (MemoryStream ms = new MemoryStream(Convert.FromBase64String(text)))
                {
                    using (CryptoStream cs = new CryptoStream(ms, decryptor, CryptoStreamMode.Read))
                    {
                        using (StreamReader sr = new StreamReader(cs))
                        {
                            return sr.ReadToEnd();
                        }
                    }
                }
            }
        }
    }
}
