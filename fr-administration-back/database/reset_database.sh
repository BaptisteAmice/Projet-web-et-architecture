#move in the folder of the script
cd "$(dirname "$0")"

#delete the database
rm -f mydatabase.db

#copy the .old
cp mydatabase.db.old mydatabase.db