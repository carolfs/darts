library(rstanarm)
library(brms)
library(dplyr)
options(mc.cores = parallel::detectCores())

expdata <- read.csv("expdata.csv", stringsAsFactors=TRUE)

# Data from the transfer test (lightning matches)
test_data <- expdata[expdata$trial_type == "test",]
# Calculate the z-score of abs_dif
test_data$abs_dif <- as.numeric(scale(test_data$best_choice - test_data$worst_choice))

# Mark within-league trials
test_data$within_league <- as.integer(test_data$league_distance == 0)

m <- brm(log(response_time) ~ 1 + abs_dif + within_league +
            (1 + abs_dif + within_league | participant),
          test_data[test_data$condition == "leagues",],
          family=exgaussian(),
          prior = set_prior("normal(0, 2.5)", class = "b"),
          control=list(max_treedepth = 12), iter=16000, refresh=10, chains=4)
saveRDS(m, "m2_prime.dat")
