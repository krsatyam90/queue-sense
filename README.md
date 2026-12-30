# Queue Sense

Queue Sense routes a support ticket to billing, access or reliability, or leaves it for manual review. The interesting decision is how much review work to accept to avoid a wrong transfer.

## Try it

Open `index.html` in a browser and enter `invoice missing`. Raise the threshold and compare the routing errors and review count. Then enter a ticket with only one recognized word. It goes to review regardless of the threshold.

The classifier uses multinomial Naive Bayes with add-one smoothing and equal class priors. It counts each recognized term once. The score is uncalibrated. The 18 training tickets and 12 labelled checks are fictional.

## Optional public examples

Run `python serve.py` and open [localhost on port 8011](http://127.0.0.1:8011). The public feed uses issues from Microsoft’s VS Code repository. These examples stay out of the training set.

Run `node test.cjs` with Node.js 20 or later to check routing and fallback behavior.
