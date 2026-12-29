cd /home/claude/oyun/son
KF=film/oa.json python3 oykadro.py $(cat film/a.txt) > film/oa.log 2>&1 &
KF=film/ob.json python3 oykadro.py $(cat film/b.txt) > film/ob.log 2>&1 &
wait; python3 oykadro.py birles film/oa.json film/ob.json; echo OYTAMAM
bash paket-hepsi.sh; echo HDTAMAM
