Is the best novice better than the worst professional?
Category labels versus relative performance in decisions from experience
=======================================================================

Carolina Feher da Silva (School of Psychology, University of Surrey)
Todd A. Hare (Zurich Center for Neuroeconomics, University of Zurich)

Contact: c.feherdasilva@surrey.ac.uk

This repository contains the experimental task, the anonymised data and
the R code for the study described in the preprint above. The code
reproduces all the statistical analyses reported in the preprint. It does
not reproduce the figures or tables.

Pre-registration: https://osf.io/4pcsy/


REPOSITORY CONTENTS
-------------------

LICENSE.txt
    Licence terms (CC BY-SA 4.0), including exceptions for the
    third-party data.

task/
    The experiment as run in the browser.

    task/cndl/    Leagues condition.
    task/cndn/    No-leagues condition.

    Each folder contains index.html, task.js and styles.css, and an
    assets/ folder with the player avatars, logos, the participant
    information sheet (oakhaven_darts_information_sheet.pdf) and the
    two instruction videos (initial_instructions.mp4, shown before the
    comprehension quiz, and phase2_instructions.mp4, shown before the
    transfer test). task/cndl/ also contains package.json and
    package-lock.json.

    The task was hosted on University of Zurich servers and run in
    full-screen mode. To try it locally, serve the folder with any
    static web server (recommended: https://www.npmjs.com/package/serve)
    and open index.html in a browser. Data are saved
    to the study server, so a local copy will not save responses.

data_analysis/
    Data and R code.

    raw_data/sub_PNNN_lg.csv, raw_data/sub_PNNN_nl.csv
        One file per participant (P001 to P160). The suffix gives the
        condition: _lg = leagues, _nl = no leagues. Files are
        anonymised: Prolific IDs, dates and times were removed after
        payment and replaced with study IDs.

    expdata.csv
        Trial-level data from all 160 participants, combined from the
        files in raw_data/. This is the input to data_analysis.R and
        model2_prime.R.

    data_noleagues_abstract.csv
        Transfer-test data from our no-leagues participants combined
        with data from the Control condition of Experiment 1 of Hayes
        and Wedell (2023), recoded to the same format. This is the
        input to compare_to_abstract.R. The rows from Hayes and Wedell
        (2023) are not covered by this repository's licence; see
        LICENSE.txt.

    data_analysis.R
        Pre-registered analyses (H1 to H3): Model 1 and Model 2.

    model2_prime.R
        Exploratory analysis: Model 2'.

    compare_to_abstract.R
        Exploratory analysis: comparison of the no-leagues condition
        with Hayes and Wedell (2023).


VARIABLES
---------

Each trial records the trial type (learning or test), the trial number,
the scenario identifier (from Hayes and Wedell, 2023), the pair of
players by data code and the side on which each was shown, the choice,
the response time in milliseconds and the score. For each participant,
the data also record the condition, the comprehension-quiz attempts and
answers, and the mapping of names and images to players.

Variables derived for the transfer-test analyses:

  options         28-level factor naming the two players in the pair by
                  data code, lower code first (Op1Op2 = Novice 1 vs
                  Novice 2, ..., Op7Op8 = Professional 1 vs
                  Professional 2).
  chose_best      1 if the participant chose the player with the higher
                  mean score, 0 otherwise.
  rank            A player's rank within their league: 2 for the winner
                  (even codes), 1 for the loser (odd codes).
  league          A player's league, 1 (Novice) to 4 (Professional),
                  equal to ceiling(code / 2).
  rank_dif        Rank of the better player minus rank of the worse
                  player (-1, 0 or +1).
  league_distance League of the better player minus league of the worse
                  player (0 to 3).
  within_league   1 if both players are in the same league, 0
                  otherwise (not pre-registered).
  critical        1 for pairs with rank_dif = -1 (a lower-league winner
                  against a higher-league loser), 0 otherwise.
  abs_dif         Mean score of the better player minus that of the
                  worse player (12 * rank_dif + 24 * league_distance).
                  Used only in Model 2', where it is z-scored.


REQUIREMENTS AND RUNNING THE CODE
---------------------------------

R 4.5.3 with the packages rstanarm 2.32.2, brms 2.23.0 and dplyr.

Run each script from inside data_analysis/, for example:

    cd data_analysis
    Rscript data_analysis.R
    Rscript model2_prime.R
    Rscript compare_to_abstract.R

The scripts use all available CPU cores. With the long chains used here,
fitting can take several hours per model.


THIRD-PARTY DATA
----------------

data_noleagues_abstract.csv contains data derived from:

    Hayes, W. M., & Wedell, D. H. (2023). Reinforcement learning in and
    out of context: The effects of attentional focus. Journal of
    Experimental Psychology: Learning, Memory, and Cognition, 49(8),
    1193-1217. https://doi.org/10.1037/xlm0001145

The original data are available at https://osf.io/h4z8u. These rows are
included only so that the comparison can be reproduced. See LICENSE.txt.

The following files are the logos of the University of Surrey and the
University of Zurich:

  task/cndl/assets/surrey.png
  task/cndl/assets/uzh.png
  task/cndn/assets/surrey.png
  task/cndn/assets/uzh.png

See LICENSE.txt.
