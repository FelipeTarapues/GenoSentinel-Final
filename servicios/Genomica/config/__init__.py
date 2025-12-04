"""
Configuración inicial para usar PyMySQL en lugar de mysqlclient
"""
import pymysql

# Configurar PyMySQL para que Django lo use como mysqlclient
pymysql.install_as_MySQLdb()

