cd /home/claude/oyun/son
KF=film/ka.json python3 kadro.py $(cat film/a.txt) > film/ka.log 2>&1 &
KF=film/kb.json python3 kadro.py $(cat film/b.txt) > film/kb.log 2>&1 &
wait; python3 kadro.py birles film/ka.json film/kb.json; tail -c 150 film/ka.log film/kb.log; ls -la varlik | awk '{s+=$5} END {print s/1e6}'
