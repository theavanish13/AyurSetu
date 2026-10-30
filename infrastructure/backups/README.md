# Database Backup & Recovery Procedures

## PostgreSQL Backups

To take a manual snapshot of the AyurSetu database:

```bash
docker exec -t ayursetu-postgres pg_dump -U ayursetu ayursetu_db > infrastructure/backups/ayursetu_$(date +%Y%m%d_%H%M%S).sql
```

## Restoration

To restore a snapshot:

```bash
cat infrastructure/backups/backup_file.sql | docker exec -i ayursetu-postgres psql -U ayursetu -d ayursetu_db
```
