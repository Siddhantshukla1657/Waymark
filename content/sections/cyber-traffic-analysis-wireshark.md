---
id: cyber-traffic-analysis-wireshark
title: Network packet capture and Wireshark analysis
kind: learn
stage: foundations
baseHours: 8
prerequisites:
  - cyber-cryptography-and-tls
lastReviewed: "2026-12-16"
summary: Capture and filter TCP, DNS, HTTP, and TLS packets using tcpdump and Wireshark to spot anomalies and debug protocols.
whyItMatters: Both red-team recon and blue-team incident triage depend on reading what actually crosses the wire rather than guessing.
whatToLearn:
  - Packet encapsulation, TCP 3-way handshake (SYN, SYN-ACK, ACK), and RST/FIN flags
  - Capturing traffic on Linux interfaces with `tcpdump`
  - Wireshark display filters (`dns`, `http.request`, `tcp.flags.syn == 1`, `tls.handshake`)
  - Following TCP streams and spotting plaintext credential leaks or suspicious beaconing
howToLearn:
  - mode: read
    guidance: Read Wireshark Official User Guide chapters on Display Filters and Following Streams.
  - mode: drill
    guidance: Capture local HTTP/DNS traffic with tcpdump, open the `.pcap` in Wireshark, and isolate a specific request stream.
proofOfSkill: Filter a sample `.pcap` capture in Wireshark to extract an unencrypted HTTP credential or suspicious DNS lookup and reconstruct the full TCP stream.
commonMistakes:
  - Confusing tcpdump capture filters (BPF syntax) with Wireshark display filters
  - Capturing on the wrong network interface (`eth0` vs `lo` loopback) and seeing zero local packets
resources:
  - title: Wireshark Official User's Guide — Display Filters
    url: https://www.wireshark.org/docs/wsug_html_chunked/ChWorkBuildDisplayFilterSection.html
    type: read
    free: true
    checkedOn: "2026-12"
  - title: tcpdump Official Manual
    url: https://www.tcpdump.org/manpages/tcpdump.1.html
    type: read
    free: true
    checkedOn: "2026-12"
---

Logs tell you what an application *chose* to record; packet captures show what **actually crossed the network**. Learning `tcpdump` and **Wireshark** lets both defenders and penetration testers verify DNS queries, dropped TCP handshakes, plaintext leaks, and unexpected outbound connections directly from `.pcap` files.

Capture cleanly on Linux servers with `tcpdump -i any -w trace.pcap port 80 or port 53`, then inspect `trace.pcap` visually in Wireshark. Master a small set of display filters (`http.request`, `dns.qry.name`, `tcp.analysis.retransmission`, `ip.addr == ...`) and use **Follow -> TCP Stream** to reconstruct full conversations quickly.

Notice how encrypted TLS traffic still reveals connection metadata—destination IP, SNI hostname in ClientHello, timing intervals, and packet sizes—which defenders monitor for beaconing malware.

```bash
tcpdump -nn -i any -c 100 "tcp port 80 or udp port 53" -w sample.pcap
```

### Recap
- Capture `.pcap` files with `tcpdump` on servers and inspect them with Wireshark display filters locally.
- Use **Follow TCP Stream** to reconstruct full plaintext protocols and debug failed handshakes.
- Inspect unencrypted metadata (DNS queries, SNI, timing patterns) even when payloads use TLS.
