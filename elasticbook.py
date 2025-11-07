# elasticbook.py
import requests
import hashlib
import time
from elasticsearch import Elasticsearch
import hidden

# Load secrets
secrets = hidden.elastic()

# Connect to Elasticsearch
es = Elasticsearch(
    [secrets['host']],
    scheme=secrets['scheme'],
    port=secrets['port'],
    http_auth=(secrets['user'], secrets['pass'])
)

indexname = 'pg4e_a242a62eb6'

# Delete old index (if exists)
if es.indices.exists(index=indexname):
    print("Deleting existing index...")
    es.indices.delete(index=indexname)

# Create new index
es.indices.create(index=indexname)
print("Created index:", indexname)

# Download book
url = 'https://www.pg4e.com/gutenberg/cache/epub/22381/pg22381.txt'
print("Downloading book from:", url)
resp = requests.get(url)
resp.raise_for_status()
text = resp.text
lines = text.split('\n')
print("Book downloaded. Lines:", len(lines))

# Index book line by line
count = 0
for i, line in enumerate(lines):
    line = line.strip()
    if not line:
        continue

    doc = {
        'offset': i,
        'content': line
    }

    doc_id = hashlib.sha256((str(i) + line).encode()).hexdigest()
    es.index(index=indexname, id=doc_id, body=doc)
    count += 1

    if count % 500 == 0:
        print("Indexed", count, "lines...")
        time.sleep(0.1)

print("Total lines indexed:", count)

# Simple search test
res = es.search(index=indexname, body={"query": {"query_string": {"query": "prometheus"}}})
print("Search hits for 'prometheus':", res['hits']['total'])
